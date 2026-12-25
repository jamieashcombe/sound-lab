#!/bin/sh
# Supply the three licensed clips locally. Keep the original shot timing.
set -eu
cd "$(dirname "$0")"
for f in 4385 3578 810; do
  if [ ! -f "$f.mp4" ]; then echo "Missing $f.mp4 — see README.md" >&2; exit 1; fi
done
mkdir -p shots
for f in 4385 3578 810; do
  ffmpeg -nostdin -v error -y -i "$f.mp4" -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1" -an -c:v libx264 -pix_fmt yuv420p -crf 16 -preset veryfast "shots/$f.mp4"
done
(cd shots && sh ../makecafe.sh)
# Avoid the very last frames of the espresso shot by stretching its ending.
ffmpeg -nostdin -v error -y -i shots/cafe.mp4 -filter_complex '[0:v]split=3[a][b][c];[a]trim=end_frame=255,setpts=PTS-STARTPTS[v0];[b]trim=start_frame=255:end_frame=381,setpts=(PTS-STARTPTS)*135/126,fps=30,tpad=stop_mode=clone:stop_duration=1,trim=end_frame=135[v1];[c]trim=start_frame=390,setpts=PTS-STARTPTS[v2];[v0][v1][v2]concat=n=3:v=1:a=0,setsar=1[v]' -map '[v]' -an -c:v libx264 -pix_fmt yuv420p -crf 17 -preset veryfast shots/base.mp4
ffmpeg -nostdin -v error -y -f lavfi -i anullsrc=r=48000:cl=stereo -t 5 shots/silent.wav
for track in fx-clean full-clean voice; do cp "../../audio/$track.wav" shots/; done
clip() {
  ffmpeg -nostdin -v error -y -ss "$2" -i shots/base.mp4 -i "shots/$1.wav" -t "$3" -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 18 -c:a aac -b:a 256k -movflags +faststart "shots/$1.mp4"
}
clip silent 0 5
clip fx-clean 0 20
clip voice 17 7
clip full-clean 0 24
