#!/usr/bin/env python3
"""Generate original, deterministic Snakeify demo loops and cover art (stdlib only)."""

import math
import random
import struct
import wave
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "src" / "music"
SAMPLE_RATE = 22_050
TRACKS = [
    ("demo-01", 96, 48, (36, 43, 48), (36, 43, 48, 55, 53, 48, 43, 48), "#245746"),
    ("demo-02", 104, 50, (38, 45, 50), (38, 45, 50, 57, 55, 50, 45, 50), "#31534A"),
    ("demo-03", 88, 46, (34, 41, 46), (34, 41, 46, 53, 51, 46, 41, 46), "#293B60"),
    ("demo-04", 92, 44, (32, 39, 44), (32, 39, 44, 51, 49, 44, 39, 44), "#354268"),
    ("demo-05", 84, 51, (39, 46, 51), (39, 46, 51, 58, 56, 51, 46, 51), "#3D385C"),
    ("demo-06", 100, 53, (41, 48, 53), (41, 48, 53, 60, 58, 53, 48, 53), "#6A513A"),
    ("demo-07", 108, 55, (43, 50, 55), (43, 50, 55, 62, 60, 55, 50, 55), "#746044"),
    ("demo-08", 96, 49, (37, 44, 49), (37, 44, 49, 56, 54, 49, 44, 49), "#275C63"),
    ("demo-09", 90, 45, (33, 40, 45), (33, 40, 45, 52, 50, 45, 40, 45), "#1F5660"),
    ("demo-10", 98, 47, (35, 42, 47), (35, 42, 47, 54, 52, 47, 42, 47), "#294B5D"),
    ("demo-11", 102, 52, (40, 47, 52), (40, 47, 52, 59, 57, 52, 47, 52), "#704337"),
    ("demo-12", 94, 54, (42, 49, 54), (42, 49, 54, 61, 59, 54, 49, 54), "#764D3C"),
    ("demo-13", 86, 48, (36, 43, 48), (36, 43, 48, 55, 53, 48, 43, 48), "#245746"),
    ("demo-14", 82, 46, (34, 41, 46), (34, 41, 46, 53, 51, 46, 41, 46), "#293B60"),
    ("demo-15", 116, 57, (45, 52, 57), (45, 52, 57, 64, 62, 57, 52, 57), "#6A513A"),
    ("demo-16", 112, 52, (40, 47, 52), (40, 47, 52, 59, 57, 52, 47, 52), "#704337"),
    ("demo-17", 100, 49, (37, 44, 49), (37, 44, 49, 56, 54, 49, 44, 49), "#1F5660"),
    ("demo-18", 88, 51, (39, 46, 51), (39, 46, 51, 58, 56, 51, 46, 51), "#3D385C"),
    ("demo-19", 106, 50, (38, 45, 50), (38, 45, 50, 57, 55, 50, 45, 50), "#31534A"),
    ("demo-20", 80, 47, (35, 42, 47), (35, 42, 47, 54, 52, 47, 42, 47), "#354268"),
]


def midi_frequency(note: int, duration: float) -> float:
    """Choose a near-equal-tempered frequency that completes integer cycles per loop."""
    target = 440.0 * 2 ** ((note - 69) / 12)
    return max(1, round(target * duration)) / duration


def write_audio(track_id: str, bpm: int, root: int, chord: tuple[int, ...], melody: tuple[int, ...]) -> None:
    duration = 16 * 60 / bpm
    frame_count = round(duration * SAMPLE_RATE)
    beat = 60 / bpm
    rng = random.Random(track_id)
    notes = [midi_frequency(note, duration) for note in melody]
    chord_freqs = [midi_frequency(note, duration) for note in chord]
    bass_frequency = midi_frequency(root - 12, duration)
    frames = bytearray()
    for index in range(frame_count):
        t = index / SAMPLE_RATE
        beat_phase = (t / beat) % 1.0
        beat_index = int(t / beat)
        pad = sum(math.sin(2 * math.pi * freq * t) for freq in chord_freqs) * 0.055
        pad *= 0.82 + 0.18 * math.sin(2 * math.pi * t / duration)
        bass = math.sin(2 * math.pi * bass_frequency * t) * 0.11
        step = int(t / (beat / 2)) % len(notes)
        step_start = (t / (beat / 2)) % 1.0
        pluck = math.sin(2 * math.pi * notes[step] * t) * math.exp(-step_start * 6) * 0.13
        kick = math.sin(2 * math.pi * (52 - 24 * beat_phase) * t) * math.exp(-beat_phase * 17) * 0.12
        snare_phase = ((t / beat) - 1) % 2
        snare = (rng.random() * 2 - 1) * math.exp(-snare_phase * 22) * 0.035 if beat_index % 4 in (1, 3) else 0
        hat_phase = (t / (beat / 2)) % 1
        hat = (rng.random() * 2 - 1) * math.exp(-hat_phase * 42) * 0.018
        sample = max(-0.92, min(0.92, pad + bass + pluck + kick + snare + hat))
        frames.extend(struct.pack("<h", int(sample * 32767)))

    # Blend the final 35 ms into the opening so repeat playback has no sharp seam.
    fade = round(SAMPLE_RATE * 0.035)
    for index in range(fade):
        offset = (frame_count - fade + index) * 2
        start_sample = struct.unpack_from("<h", frames, index * 2)[0]
        end_sample = struct.unpack_from("<h", frames, offset)[0]
        mix = index / max(1, fade - 1)
        struct.pack_into("<h", frames, offset, int(end_sample * (1 - mix) + start_sample * mix))

    target = ROOT / "audio" / f"{track_id}.wav"
    target.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(target), "wb") as output:
        output.setnchannels(1)
        output.setsampwidth(2)
        output.setframerate(SAMPLE_RATE)
        output.writeframes(frames)


def png_chunk(kind: bytes, data: bytes) -> bytes:
    return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data) & 0xFFFFFFFF)


def write_cover(track_id: str, color: str, seed: int) -> None:
    base = tuple(int(color[i:i + 2], 16) for i in (1, 3, 5))
    pixels = bytearray()
    for y in range(256):
        pixels.append(0)
        for x in range(256):
            dx, dy = x - (98 + seed % 55), y - (100 + seed % 45)
            radius = math.sqrt(dx * dx + dy * dy)
            wave = math.sin((x + y * 0.65 + seed * 7) / (14 + seed % 9))
            glow = max(0, 1 - radius / 205) * (0.18 + 0.16 * wave)
            ring = max(0, 1 - abs((radius % (25 + seed % 16)) - 3) / 8) * 0.22
            line = max(0, 1 - abs(y - (168 + 22 * math.sin(x / 31 + seed))) / 2.5) * 0.28
            lift = glow + ring + line
            pixels.extend(tuple(min(255, int(channel * (0.34 + lift) + 242 * lift)) for channel in base))
    raw = b"\x89PNG\r\n\x1a\n"
    raw += png_chunk(b"IHDR", struct.pack(">2I5B", 256, 256, 8, 2, 0, 0, 0))
    raw += png_chunk(b"IDAT", zlib.compress(bytes(pixels), level=9))
    raw += png_chunk(b"IEND", b"")
    target = ROOT / "artwork" / f"{track_id}.png"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(raw)


def main() -> None:
    for track_id, bpm, root, chord, melody, color in TRACKS:
        write_audio(track_id, bpm, root, chord, melody)
        write_cover(track_id, color, int(track_id[-2:]))
    print(f"Generated {len(TRACKS)} original loop recordings and cover images under {ROOT}.")


if __name__ == "__main__":
    main()
