# Hi, I’m Snega Thiyagarajan

I work on backend systems in **Go and TypeScript** at DevRev. I’m interested in what happens when requests compete for the same resource, from a batch of imports to threads waiting on a semaphore.

[LinkedIn](https://www.linkedin.com/in/snega-thiyagarajan-95407b315/) · [All repositories](https://github.com/Snega12?tab=repositories)

## Queue Lab

An alert arrives while an indexing job holds the only permit. An export and a sync are already waiting. **Who gets the permit next?**

[![Queue Lab animation comparing FIFO, priority and aging. The alert waits eight ticks under FIFO and one under priority or aging.](https://raw.githubusercontent.com/Snega12/Snega12/main/queue-lab/demo.gif)](https://snega12.github.io/Snega12/queue-lab/)

Priority gets the alert moving seven ticks sooner, but the export’s wait grows from three ticks to eleven. In the interactive demo, change the arrival times or try the **Long wait** scenario to see how aging helps a task that keeps getting passed over.

**[Try Queue Lab live ↗](https://snega12.github.io/Snega12/queue-lab/)** · [Explore the model and tests](https://github.com/Snega12/Snega12/tree/main/queue-lab) · [Download for offline use](https://github.com/Snega12/Snega12/raw/refs/heads/main/queue-lab/index.html)

## More projects

- **[Linux semaphore experiment](https://github.com/Snega12/priority-based-implementation-in-semaphore/blob/master/kernel/locking/semaphore.c#L58-L76)** · I explored how a semaphore could select a waiting thread by priority. That question inspired Queue Lab.
- **[Ice cream shop chatbot](https://github.com/Snega12/flask-chatbot/blob/main/app.py)** · A Flask and Socket.IO chatbot that answers questions about flavors, store hours and pickup using keyword matching.
