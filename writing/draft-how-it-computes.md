# How does a quantum computer compute?

*First draft, text moved out of the first article and baseline-1.md on 2026-12-24. The first section follows on from the half pulse in draft-what-is-a-qubit.md, so it has to be explained again here. The lock section still has the maths and the parts Lennart wanted reworked: start from what any computer does.*

## How can two random steps give a certain result?

Different ways to reach the same result can cancel each other out.

Each of the two parts comes with a number, called its **amplitude**. The further it is from zero, the more likely you are to read that result. An amplitude is not a chance, because a chance can't be negative and an amplitude can.

After two half pulses, there are two ways to end up at 0. The qubit stayed at 0 both times, or it went up and came back down. These two have opposite signs, so together they make zero, and you never read 0. There are also two ways to end up at 1. The qubit went up with the first pulse, or with the second. These have the same sign, so they add up, and you always read 1.

This is called **interference**. Water waves do it too. Where the top of one wave meets the bottom of another, the water stays flat.

The sign comes from timing. If you send the second half pulse at the opposite moment of the swing, the signs change places. Now the ways to reach 1 cancel, and you always read 0. So by timing the pulses, you decide what cancels.

## How does that compute anything?

Two qubits have four possible readings: 00, 01, 10 and 11. The pair is described by four amplitudes, one for each. Three qubits have eight, and every qubit you add doubles the count. Fifty qubits have about a quadrillion.

It is tempting to say that the computer tries a quadrillion answers at once. But you only get one reading, and if you do nothing clever it is a random one. The work lies in making the wrong answers cancel before you look.

Here is the smallest example that does something. A lock has four combinations, and one of them opens it. You can't see which, you can only test. A normal computer may need three tests before it knows.

Take two qubits, one amplitude per combination, and start with all four equal:

| | 00 | 01 | 10 | 11 |
|---|---|---|---|---|
| Start | 0.5 | 0.5 | 0.5 | 0.5 |
| After the test | 0.5 | 0.5 | **−0.5** | 0.5 |
| After mixing | 0 | 0 | **1** | 0 |

**The test** is a set of pulses that works like the lock: it flips the sign of a combination that opens it. We don't need to know the answer to build it, just as someone can build a machine that checks whether a sudoku is right without having solved it. It acts on all four amplitudes in one go. But reading now would tell us nothing, because −0.5 times −0.5 is the same 0.25 as for the others.

**The mixing** makes the sign visible. It takes the average of the four, which is 0.25, and moves each amplitude to the other side of it, the same distance away. The 0.5s are 0.25 above the average, so they land at 0. The −0.5 is 0.75 below, so it lands at 1. Now we read, and get 10 with certainty, after a single test.

This is Grover's algorithm. With more combinations you repeat the two steps. For a million combinations it takes about 800 rounds, instead of up to a million tests.
