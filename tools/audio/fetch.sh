#!/bin/sh
set -e
n=$(printf %02d $1)
curl -s -o raw/b$n.mp3 "$2"
python3 align2.py raw/b$n.mp3 $1
echo "done $1" >> STATE.md
