#!/usr/bin/env python3
"""
Generate a short talking intro video of Ming Star using Gemini Omni 1.2 Flash
(gemini-omni-1.2-flash) from public/assets/fresh-looking-me.webp.

Requires:
  pip install -U google-genai
  export GEMINI_API_KEY="your-api-key"
"""

import os
import sys
import time
from pathlib import Path
from google import genai
from google.genai import types

def main():
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        print("Error: GEMINI_API_KEY environment variable is not set.", file=sys.stderr)
        sys.exit(1)

    root = Path(__file__).resolve().parent.parent
    img_path = root / "public" / "assets" / "fresh-looking-me.webp"
    out_path = root / "public" / "assets" / "videos" / "ming-intro.mp4"

    client = genai.Client(api_key=api_key)

    print(f"Uploading {img_path}...")
    uploaded = client.files.upload(file=str(img_path))
    while uploaded.state.name == "PROCESSING":
        time.sleep(2)
        uploaded = client.files.get(name=uploaded.name)

    prompt = (
        "From this portrait, generate a natural, friendly 8-second talking-head video "
        "in a clean bright studio. The young man smiles warmly, looks directly at the camera, "
        "and speaks clearly with natural hand gestures: "
        "'Hi, I am Ming Star, a freelance web developer. I help business owners build fast, "
        "trustworthy websites and stay with you long after launch.' "
        "Natural lighting, crisp 16:9 framing, subtle camera stability."
    )

    print("Generating video with gemini-omni-1.2-flash...")
    interaction = client.interactions.create(
        model="gemini-omni-1.2-flash",
        input=[
            types.Part.from_uri(file_uri=uploaded.uri, mime_type="image/webp"),
            prompt,
        ],
        config=types.GenerateVideosConfig(
            aspect_ratio="16:9",
            resolution="720p",
            duration_seconds=8,
        ),
    )

    video_bytes = interaction.output_video
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_bytes(video_bytes)
    print(f"Saved intro video to {out_path}")

if __name__ == "__main__":
    main()
