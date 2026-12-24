# Command Core

[Play Command Core](https://tariqlukis.github.io/command-core/) · [Tariq Lukis portfolio](https://tariqlukis.github.io/play/)

Build a program, watch the robot follow it, and trace the first instruction that sends it off course. Command Core is a 3D programming puzzle game built in Unity 6 with C# and the Universal Render Pipeline.

## Playing

Use a mouse or touchscreen in a WebGL 2 browser. On a phone, turn sideways to play. Open Instructions for the lesson and swipe the queue to review a longer program. Turning upright pauses the run.

Choose Start Game, add moves and turns, and press Run Program. Each move advances one tile. The robot turns in place. Reach the green tile without hitting a red block or crossing a gap.

Complete five lessons covering sequencing, loops, decisions, variables and debugging to unlock all five challenges. You can tackle the challenges in any order. Failed challenges clear your queue or restore the original program. Progress and robot color are stored locally in the browser.

## Implementation

A C# interpreter runs the queue using Unity coroutines. Each move checks the next tile before animating. The loop keeps its variable value between passes, and the debugger tracks individual edits so a player can undo a change. The phone layout reuses the same controls with larger targets and follows the highlighted line in a scrollable queue.

## Hosting

This repository contains the playable Web build. From the root, run `python -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/. For GitHub Pages, serve the root of the main branch under /command-core/. Keep the Build directory and .nojekyll file together. Unity's gzip fallback supports static hosting without custom compression headers.

## Credits

Game by Tariq Lukis. Built with Unity 6000.0.57f1. Music includes Night Shift, Soft Sync and Afterburn.

[DM Sans](fonts/OFL.txt), [Nunito](licenses/Nunito-OFL.txt) and [Liberation Sans](licenses/LiberationSans-OFL.txt) are distributed under the SIL Open Font License.
