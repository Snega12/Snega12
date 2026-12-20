# Queue Lab

A single permit is shared by six tasks. Change the workload and compare three non-preemptive scheduling policies against the same arrivals.

## Interactive demo

[![Open Queue Lab to compare FIFO, fixed priority and aging](demo.gif)](https://snega12.github.io/Snega12/queue-lab/)

**[▶ Launch Queue Lab](https://snega12.github.io/Snega12/queue-lab/)** · [Download for offline use](https://github.com/Snega12/Snega12/raw/refs/heads/main/queue-lab/index.html)

Click the animation to open the simulator. You can also open the downloaded HTML file in a browser without installing anything.

## Try three experiments

1. **Late arrival** starts at tick 4, when the index releases the permit. FIFO chooses the export. Priority chooses the alert. Use Reset and Play to watch from tick 0.
2. **Long wait** shows how the export waits 13 ticks with fixed priority and 6 with aging. Change its priority to 1 and compare again.
3. **Same priority** gives every task equal priority. Sync and Alert arrive together, so the task letter breaks their tie. Change Alert’s priority to 1 to give it precedence under fixed priority.

## The model

At each release, the simulation selects one eligible task. When no task is ready, it jumps to the next arrival. A selected task holds the permit for its entire duration.

| Policy | Choose the smallest value |
| --- | --- |
| FIFO | Arrival time |
| Priority | Assigned priority |
| Aging | `max(0, priority - floor(wait / 2))` |

Ties use arrival time, then task letter. Wait is start time minus arrival time. Mean wait includes every task in the completed schedule. The model uses integer ticks and assumes zero handoff overhead. It illustrates scheduling choices, with no kernel execution or performance measurements.

## Run the tests

With Node.js 20 or newer, run `node --test queue-lab/test.mjs` from the repository root. The tests load the model directly from the standalone HTML file and check the examples, ties, idle periods and 500 generated workloads across all three policies.

Inspired by the [priority queue in my Linux experiment](https://github.com/Snega12/priority-based-implementation-in-semaphore/blob/master/kernel/locking/priority_queue.c). The simulator adds aging and a FIFO baseline.
