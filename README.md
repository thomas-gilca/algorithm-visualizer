# Algorithm Visualizer

Step-by-step animations of classic algorithms. Play them, pause them, or step through
one comparison at a time while the matching line of pseudocode lights up.

**Live demo:** https://thomas-gilca.github.io/algorithm-visualizer/#/sorting/bubble

![Quick Sort, step by step] (docs/quick-sort.gif)

## What is inside

- Sorting: Bubble, Selection, Insertion, Merge, Quick, Heap
- Searching: linear and binary search
- Play, pause, step forward and back, scrub to any step, change the speed
- Your own input or random arrays; light and dark theme; works on phones

## Run it locally

    npm install
    npm run dev
    npx vitest run

## How it works

Every algorithm is a JavaScript generator. At each comparison or write it yields a
snapshot of its state. The app collects all snapshots once, and the player only
moves an index through them, so stepping back is free.

## Built with

Vanilla JavaScript, Vite and Vitest.