#!/bin/bash
# usage: prod.sh <sha>  -- builds in worktree and measures, stops server
cd /d/pv2-perf && git checkout -q "$1" && npx next build 2>&1 | tail -1
(npx next start -p 3100 > start.log 2>&1 &); sleep 6
cd /d/portfolio-v2 && node shots/${SCRIPT:-perf}.cjs http://localhost:3100; ONLY=m node shots/${SCRIPT:-perf}.cjs http://localhost:3100
PID=$(netstat -ano | grep ':3100 .*LISTENING' | head -1 | awk '{print $5}'); [ -n "$PID" ] && taskkill //F //PID $PID >/dev/null
