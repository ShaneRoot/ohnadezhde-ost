#!/usr/bin/env python3
"""Import Amalgama HTML or plain-text lyric files into js/lyrics.js."""

from __future__ import annotations

import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TRANSLATE_DIR = ROOT / "assets" / "translate"
OUT_FILE = ROOT / "js" / "lyrics.js"


def clean_html_text(value: str) -> str:
    value = re.sub(r"<[^>]+>", "", value)
    value = value.replace("\xa0", " ").strip()
    return re.sub(r"\s+", " ", value)


def decode_html(raw: bytes) -> str:
    for encoding in ("cp1251", "utf-8", "latin-1"):
        try:
            return raw.decode(encoding)
        except UnicodeDecodeError:
            continue
    raise ValueError("Could not decode HTML file")


def parse_amalgama_html(html: str) -> list[list[str]]:
    containers = re.findall(
        r'<div class="(?:string_container|empty_container)"[^>]*>.*?<div class="original"[^>]*>(.*?)</div>\s*<div class="translate"[^>]*>(.*?)</div>',
        html,
        re.S,
    )

    lines: list[list[str]] = []
    for orig, trans in containers:
        original = clean_html_text(orig)
        translation = clean_html_text(trans)
        if original.startswith("*") or original.startswith("—"):
            continue
        if translation.startswith("1 —") or translation.startswith("1—"):
            continue
        translation = re.sub(r"\s+\d+$", "", translation)
        lines.append([original, translation])
    return lines


def parse_lyrhub_html(html_content: str) -> list[list[str]]:
    containers = re.findall(
        r'<div class="(?:string )?bordered"[^>]*>\s*<div class="orlangstr"[^>]*>(.*?)</div>\s*<div class="trsllangstr"[^>]*>(.*?)</div>',
        html_content,
        re.S,
    )

    lines: list[list[str]] = []
    for orig, trans in containers:
        original = html.unescape(clean_html_text(orig))
        translation = html.unescape(clean_html_text(trans))
        lines.append([original, translation])
    return lines


def parse_html_lyrics(path: Path) -> list[list[str]]:
    html_content = decode_html(path.read_bytes())
    lines = parse_amalgama_html(html_content)
    if not lines:
        lines = parse_lyrhub_html(html_content)
    return lines


def parse_plain_text(path: Path) -> tuple[str, list[list[str]], str | None, str | None]:
    text = path.read_text(encoding="utf-8")
    lang = "en"
    character_note = None
    translation_note = None
    lines: list[list[str]] = []

    for raw_line in text.splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or line.startswith("="):
            continue
        if line.upper().startswith("LANG:"):
            lang = line.split(":", 1)[1].strip().lower()
            continue
        if line.upper().startswith("CHARACTER:"):
            character_note = line.split(":", 1)[1].strip()
            continue
        if line.upper().startswith("NOTE:"):
            translation_note = line.split(":", 1)[1].strip()
            continue
        if line.startswith("@"):
            content = line[1:].strip()
            if "|" in content:
                original, translation = [part.strip() for part in content.split("|", 1)]
                lines.append([original, translation, "tag"])
            continue
        if "|" in line:
            original, translation = [part.strip() for part in line.split("|", 1)]
            lines.append([original, translation])
            continue
        if lines and lines[-1][0] and not lines[-1][1]:
            lines[-1][1] = line
            continue
        lines.append([line, ""])

    return lang, lines, character_note, translation_note


def detect_lang(path: Path, lines: list[list[str]]) -> str:
    if path.suffix == ".txt":
        lang, _, _, _ = parse_plain_text(path)
        return lang

    sample = " ".join(line[0] for line in lines[:8]).lower()
    cyrillic = sum(1 for ch in sample if "\u0400" <= ch <= "\u04ff")
    latin = sum(1 for ch in sample if "a" <= ch <= "z")
    return "ru" if cyrillic > latin else "en"


def track_number_from_name(name: str) -> int | None:
    match = re.match(r"^(\d{1,2})", name)
    return int(match.group(1)) if match else None


def load_track(path: Path) -> tuple[int, str, list[list[str]], str | None, str | None]:
    number = track_number_from_name(path.name)
    if number is None:
        raise ValueError(f"File name must start with track number: {path.name}")

    character_note = None
    translation_note = None
    if path.suffix.lower() == ".html":
        lines = parse_html_lyrics(path)
        lang = detect_lang(path, lines)
    elif path.suffix.lower() == ".txt":
        lang, lines, character_note, translation_note = parse_plain_text(path)
    else:
        raise ValueError(f"Unsupported file type: {path.suffix}")

    return number, lang, lines, character_note, translation_note


def render_js(tracks: dict[int, dict]) -> str:
    parts = ["/* Lyrics imported from assets/translate/ */", "const TRACK_LYRICS = {"]

    for number in sorted(tracks):
        track = tracks[number]
        parts.append(f"  {number}: {{")
        parts.append(f'    lang: {json.dumps(track["lang"])},')
        if track.get("characterNote"):
            parts.append(f'    characterNote: {json.dumps(track["characterNote"], ensure_ascii=False)},')
        if track.get("translationNote"):
            parts.append(f'    translationNote: {json.dumps(track["translationNote"], ensure_ascii=False)},')
        parts.append("    lines: [")
        for line in track["lines"]:
            if len(line) >= 3 and line[2] == "tag":
                parts.append(
                    f'      [{json.dumps(line[0], ensure_ascii=False)}, {json.dumps(line[1], ensure_ascii=False)}, "tag"],'
                )
            else:
                parts.append(
                    f'      [{json.dumps(line[0], ensure_ascii=False)}, {json.dumps(line[1], ensure_ascii=False)}],'
                )
        parts.append("    ]")
        parts.append("  },")

    parts.append("};")
    parts.append("")
    return "\n".join(parts)


def main() -> int:
    if not TRANSLATE_DIR.exists():
        print(f"Missing directory: {TRANSLATE_DIR}", file=sys.stderr)
        return 1

    tracks: dict[int, dict] = {}
    files = sorted(
        path
        for path in TRANSLATE_DIR.iterdir()
        if path.suffix.lower() in {".html", ".txt"} and track_number_from_name(path.name)
    )

    if not files:
        print("No numbered .html or .txt files found in assets/translate/", file=sys.stderr)
        return 1

    for path in files:
        number, lang, lines, character_note, translation_note = load_track(path)
        track_data = {"lang": lang, "lines": lines}
        if character_note:
            track_data["characterNote"] = character_note
        if translation_note:
            track_data["translationNote"] = translation_note
        tracks[number] = track_data
        print(f"Imported track {number:02d} from {path.name} ({len(lines)} lines)")

    OUT_FILE.write_text(render_js(tracks), encoding="utf-8")
    print(f"Wrote {OUT_FILE}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
