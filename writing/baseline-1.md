# What is a quantum computer?

*What it is, what it isn't, and what it's good for.*

You have probably seen the picture: a golden chandelier, disc below disc, with hundreds of thin metal tubes running down between them. It looks like nothing else that people call a computer.

Most of what you see in that picture doesn't compute anything. It is the inside of a refrigerator. The computer is a chip, usually in a small metal case at the very bottom, and everything above it exists to keep that chip cold and to carry signals to it and back.

Not every quantum computer looks like this. Some hold single atoms in place with electric fields or laser light and have no chandelier at all. This article follows the golden kind, built from superconducting circuits. The second half, about how it computes, is true for all of them.

## Why the chandelier?

You can't go from room temperature to nearly the coldest temperature possible in one step, because heat leaks in along everything that connects the two. So the fridge works in stages. Each disc is colder than the one above it and catches most of the heat coming down before it reaches the next.

Temperatures this low are counted in kelvin, which starts at absolute zero, the point where there is no more heat to take away. Room temperature is about 300 kelvin. The discs sit at roughly 50, then 4, then 1, then 0.1, and the last at about 0.01 to 0.02 kelvin.

The discs are copper because copper carries heat well, even when it is this cold. The gold is a thin coating. Bare copper slowly grows a layer of oxide, and oxide between two parts blocks heat from passing. Gold doesn't oxidise.

The tubes are cables. The chip is controlled from ordinary electronics standing in the room, and each qubit, the thing we are here for, needs its own connections. Heat travels down cables too, both through the metal and as electrical noise mixed in with the signal. So at several discs the signal is deliberately weakened, by about a million times in total. The signal starts out strong enough to survive that. The noise from the warm room doesn't.

When the machine runs, you see none of this. It is closed up inside metal cans with the air pumped out. The photos are taken with the cans off.

## What is at the bottom?

On the chip are small circuits made of metal. Each one is a **qubit**, and at heart it is two pieces of metal with a very thin barrier between them. Electrons can move from one piece to the other and back, and once pushed, they swing to and fro, about five billion times a second.

A swing in a playground can swing a little, a lot, or anything between. This circuit can't. It can only have certain amounts of energy, like a ladder where you can stand on a rung but not between two rungs. That is true of everything in nature that is held in place, including the playground swing. There, the rungs are so close together that no one could ever notice. In a circuit this small, cold and undisturbed, they are far enough apart to tell one from the next.

The lowest rung is called 0. The next one up is called 1. That is what the 0 and the 1 in a quantum computer physically are: two amounts of energy in a small circuit.

Two details of the circuit follow from this.

**The metal has to be superconducting,** which means that current flows through it without any resistance. In ordinary metal, resistance turns the swinging into heat and it dies out almost at once.

**The barrier makes the rungs uneven.** To move the circuit from 0 to 1, you send it a short pulse of microwaves whose energy matches that step. In a plain circuit all the steps are the same size, so the pulse that takes you from 0 to 1 would also take you from 1 to 2, and on up. With the barrier, each step is a slightly different size. The pulse fits the first step and hardly touches the others, so we can treat the circuit as if it only had two rungs.

## Why so cold?

You might think the cold is there to make the metal superconducting. That is part of it, but the aluminium often used in these circuits does that at about 1.2 kelvin. The fridge goes a hundred times colder.

The reason is the size of the step from 0 to 1. Heat is random motion, and it hands out energy in random portions. At room temperature a typical portion is over a thousand times bigger than the step. The circuit would be knocked up and down the ladder constantly, and a 0 wouldn't stay a 0.

At 4 kelvin a typical portion is still about 17 times the step. At 1.2 kelvin it is 5 times. Only at around 0.02 kelvin does it fall to about a twelfth of the step. Then, on paper, heat lifts the circuit from 0 to 1 only a few times in a million. In practice it is worse than that, because some disturbance always gets through.

So why not build a circuit with a bigger step? Then it wouldn't need such cold. People are working on that, but a bigger step needs faster electronics and other materials. Five billion swings a second happens to be close to what phones and wifi use, so the electronics for it are well understood.

## What does "both 0 and 1" mean?

A normal computer has two clearly different states as well, a high voltage and a low one. So far we have built a very expensive version of that. The difference starts when you use half a pulse.

If a full pulse takes the circuit from 0 to 1, a pulse half as long takes it to a state that is neither. This state is usually described as "0 and 1 at the same time", and that sentence is where most explanations stop. Here is what it stands for.

The state of a qubit is described by two numbers, one for 0 and one for 1. They are called **amplitudes**. After half a pulse, both are about 0.71.

When you read the qubit, you don't get to see those numbers. You get 0 or 1. The amplitudes tell you how likely each is: multiply the amplitude by itself. 0.71 × 0.71 is about 0.5, so you get 0 half of the time and 1 the other half. After that, the qubit is in whichever state you read, and the old amplitudes are gone.

Why does reading give only one of them, and what picks which? Here we have to stop, and so does everyone else. The rule predicts experiments extremely well, but physicists still disagree about what is really going on underneath it.

## Isn't that just a coin toss?

If amplitudes were only chances, yes. You could copy the whole thing with a normal computer and a random number. But a chance can't be negative, and an amplitude can.

Take a qubit that is 0 and do an operation called a Hadamard, which is built from pulses like the ones above. It turns 0 into the amplitudes 0.71 and 0.71. Reading it now would be a fair coin toss.

Don't read it. Do the same operation again. It splits each part once more:

- The 0 part splits into +0.5 for 0 and +0.5 for 1.
- The 1 part splits into +0.5 for 0 and **−0.5** for 1.

Now add them up. For 0, 0.5 + 0.5 = 1. For 1, 0.5 − 0.5 = 0. The qubit is 0 again, with certainty.

A coin can't do that. If you toss a coin and then toss it again, it is still random. Here, two ways of reaching 1 cancelled each other out. This is called **interference**, and it is what a quantum computer has that a normal one doesn't.

The minus sign is physical, too. It comes from the timing of the swinging: two swings can move together, or exactly opposite to each other. The timing of the pulse decides which.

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

## So is it just a faster computer?

No. For almost everything you do with a computer, it would be slower and worse. A single step on a quantum computer takes far longer than on your phone. It wins only when there is a way to make the wrong answers cancel, and only for a few kinds of problems do we know one.

The search above is one of them, but going from a million to 800 is a small win by these standards. It can easily be eaten up by the slower steps. Two others are much bigger:

- **Simulating nature.** Molecules and materials follow the same rules as qubits, with the same doubling for every part you add. That doubling is what defeats a normal computer. A quantum computer has it built in. This could help us understand chemical reactions and new materials.
- **Breaking some encryption.** Much of the encryption on the internet relies on it being hard to find which two primes were multiplied to make a big number. That problem has a hidden repeating pattern, and interference is very good at bringing out patterns.

## What is stopping us?

Errors. Anything that touches a qubit can change its amplitudes: a bit of heat, a flaw in the metal, a pulse that is slightly off. On one of the best machines today, one that uses single atoms, about 8 in 10,000 operations on a pair of qubits go wrong. That sounds good until you need billions of them in a row.

The way out is to spread one qubit's information over many, so that errors can be spotted and fixed along the way. In 2024 Google did this with 101 qubits. Together they acted as one better qubit that lasted more than twice as long as the best single one on the chip. It still failed about once every 700 rounds of checking, and a round takes a millionth of a second.

That shows how far there is to go. In 2025, breaking a common type of encryption was estimated to need just under a million qubits, running for almost a week. Newer estimates are lower, but today's golden machines have somewhere between a hundred and a thousand or so.

There are experiments in which a quantum computer did something no normal computer is known to manage in reasonable time. So far these are problems picked because they suit the machine, not ones that anybody needed solved. *(December 2026)*

## So, what is it?

A quantum computer is a machine that stores information in things small and undisturbed enough to have amplitudes, and then steers those amplitudes so that wrong answers cancel and right ones add up. The chandelier is what it takes to leave a small piece of metal undisturbed for long enough.
