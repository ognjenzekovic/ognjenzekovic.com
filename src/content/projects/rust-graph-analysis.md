---
title: Parallel graph analysis in Rust
summary: BFS, connected components and PageRank on a graph with a million nodes and 10 million edges; up to 8.2× faster on 8 threads.
context: Master's course "Parallel and distributed architectures and languages", FTN
listContext: Master's course, FTN
role: Built it alone
period: '2026'
stack: [Rust, Rayon, atomics]
listStack: [Rust, Rayon]
links:
  - label: Source on GitHub
    href: https://github.com/ognjenzekovic/graph-analysis
order: 6
visual: speedup
---

## What it is

BFS, weakly connected components and PageRank, each in a sequential and a parallel version, on graphs of up to a million nodes and 10 million edges. The use case is diagnosing faults in a network.

## How it works

Rayon for data parallelism. Connected components use a lock-free union-find: atomic compare-and-swap, with path halving to keep the trees flat.

## Result

On 8 threads, on a random graph with a million nodes and 10 million edges: connected components ran 8.2× faster than the sequential version, PageRank 3.3× and BFS 2.7×.

## The hard part

The connected-components speedup is above linear: 8.2× on 8 threads, and already 3.1× on 2. The reason is that the two versions don't use the same union-find. The sequential one uses recursive path compression with union by rank; the parallel one is lock-free with path halving. So part of the 8.2× comes from the leaner union-find, not only from the threads.
