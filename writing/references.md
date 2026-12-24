# Writing references

For the article style, same method as design/references/notes.md. Draft (2026-12-24): nothing is decided until Lennart has read and reacted to these.
Claude read the pages through a summarising tool, so check wording on the page before quoting it.

| Reference | Take | Leave |
|---|---|---|
| [Mechanical Watch](https://ciechanow.ski/mechanical-watch/), Bartosz Ciechanowski | One real object from start to finish. Follows the energy through the machine. Each part arrives as the fix for a problem you just saw. Tells you that you needn't remember the names | Its length, an interactive 3D model for everything |
| [Interview with Tim Urban (Wait But Why)](https://review.firstround.com/wait-but-whys-tim-urban-on-parsing-and-transmitting-complex-ideas/) | Decide where the reader stands from 1 to 10 before writing. Write as a fellow layman, say what you don't know. Most of the work is understanding it yourself | – |
| [Steven Pinker on the curse of knowledge](https://news.harvard.edu/gazette/story/2012/11/exorcising-the-curse-of-knowledge) | We forget what others don't know. Point at things the reader can see. A hard idea doesn't need abstract words. Test the draft on a real reader | – |
| [Why Is Quantum Computing So Hard to Explain?](https://www.quantamagazine.org/why-is-quantum-computing-so-hard-to-explain-20210608/), Scott Aaronson | What the usual answer gets wrong: "tries all answers at once" fails because reading gives one random answer. Say the limits plainly | Needing the maths to be honest; we link to the courses |
| [Journey to the center of a quantum computer](https://www.popsci.com/technology/in-photos-journey-to-the-center-of-a-quantum-computer/), Popular Science | Counterexample on our own topic: walks through the machine | Names parts without explaining them (Josephson junction, entanglement) |
| [Zinsser on science writing](https://www.brainpickings.org/2015/05/27/william-zinsser-on-writing-well-science/) (excerpts from *On Writing Well*) | Upside-down pyramid: start with the one fact the reader needs before any other, each sentence builds on the last. No leaps | – |
| [Write Simply](https://paulgraham.com/simply.html), Paul Graham | Many readers aren't native speakers. Said simply, an empty sentence shows itself. Most of the editing is cutting | – |
| [Quantum computing for the very curious](https://quantum.country/qcvc), Matuschak and Nielsen (only the opening read) | Asks what a computer is before it gets to the quantum one | The maths that follows |

Research: [seductive details](https://en.wikipedia.org/wiki/Seductive_details), interesting but irrelevant facts, make a text harder to learn from. A fun fact has to carry the explanation or go.

## Feedback on baseline 1 (2026-12-24)

Lennart's marks:
- Slop: "and that sentence is where most explanations stop. Here is what it stands for." Talks about the article instead of the subject
- Lost: "multiply the amplitude by itself", no reason given. Maths has to be simple in the moment, it could be the first thing someone reads
- "How does that compute anything?": cut or fully rework, it talks about qubits, not computing
- "So, what is it?": remove
- "to and fro" got corrected to "to and from": an idiom that trips people, use "back and forth"

## Feedback on version 2 (2026-12-24)

Liked: simpler tone, paints a picture. Marks:
- Say that 0 and 1 are the same values a normal computer uses (bits): connect new things to what the reader knows
- "The step is tiny": give a scale, tiny compared to what?
- Why the cold end is at the bottom: Lennart expected "heat rises". Answer the obvious wrong guess in the text
- "Both 0 and 1": the conclusion didn't land, rewritten
- Later the same day: both qubit sections removed. The article is about a quantum computer, not the qubit or its calculations. One article, one subject; the rest becomes its own article
- "On the lowest rung it is a 0, and on the next one up it is a 1": talking around it, words for the sake of words. Say it once, directly: "the two lowest rungs are the 0 and the 1"
- "Is it just a faster computer?": say when it is faster (someone found an algorithm that needs far fewer steps), in a friendly tone
- Ladder and rungs removed: it didn't help to picture it. If something can be said plainly, no metaphor. The guitar string stays because it gives the reason
- Don't put the word "one" next to the number 1 ("the next one is the 1"), it is hard to read
- "The two lowest energies are 0 and 1" raised the question whether there are higher ones. A word like "lowest" raises a question, so answer it right there
