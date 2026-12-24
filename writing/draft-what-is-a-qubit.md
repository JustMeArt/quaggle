# What is a qubit?

*First draft, text moved out of the first article on 2026-12-24. Needs an opening of its own that says what a qubit physically is. "Measuring" can start here. Replace "rung": the ladder is gone from the first article.*

## What does "both 0 and 1" mean?

So far, a qubit does the same as a normal bit. The difference starts when you send only half a pulse.

A full pulse takes the circuit from 0 to 1. After half a pulse, it is on neither rung. If you now read the qubit, you get 0 half of the time and 1 the other half, and you can't know in advance which. After that, it is on the rung you read, and the state from before is gone.

That sounds like a coin that has landed and that you haven't looked at yet. You can test whether it is one. Send a second half pulse, without reading in between.

If the qubit were secretly already 0 or 1, the second half pulse would make it random again, as the first one did. That isn't what happens. You get 1, every time.

So the qubit is not like the coin. A coin under your hand is already heads or tails, and looking only tells you which. After half a pulse, the qubit is not 0 or 1 yet. Its state has two parts, one for 0 and one for 1, and the second half pulse acts on both of them. Together they give a certain 1.

If you read the qubit in between, only one of the parts is left. The second half pulse then has only that one to act on, and the result is random again.

That is what "both 0 and 1" means. You can never read both. But until you read, both parts are there, and both affect what happens next.
