# How we write Quaggle articles

Made on 2026-12-24 from the feedback on the first article. Every rule comes from a sentence that didn't work. The full list of marks is in `references.md`.

## The vision

Every time the reader would ask "why?", the article answers it or openly says it stops there. Go down until the "why" is settled, then stop. Give reasons, not names.

The reader is curious and knows nothing about the topic. At the end they can answer a friend's questions about it in their own words.

## The article

- **One subject.** An article about the computer doesn't explain how a qubit behaves. What doesn't fit becomes its own article, and we say so in one sentence.
- **Each section answers what the last one left open.** If two sections can swap places without anyone noticing, the order isn't doing anything.
- **Say what needs protecting before what protects it.** The same goes for every fix: first the problem, then the solution.
- **Cut facts nothing depends on,** even interesting ones. The gold coating went for this reason.
- **A picture explains, it doesn't decorate.** It sits next to the sentence it shows. Orange marks what the text is about, nothing else. Say in the caption where the drawing cheats. About one per section, at most two on one screen, and little that moves: hook the reader, don't rob their attention.
- **End when the last question is answered.** No summary.

## The sentence

**Say it once, directly.** If the reader already has it, don't walk around it.
- No: "On the lowest rung it is a 0, and on the next one up it is a 1."
- Yes: "We only use the two lowest, as 0 and 1."

**Say it plainly before you reach for a picture.** A comparison stays only if it gives the reason for something. The ladder only described the energies, so it went. The guitar string shows why only certain energies fit, so it stayed.

**Answer the question your own word raises, right there.** "The two lowest energies" makes people ask whether there are higher ones.
- No: "In a qubit, the two lowest energies are 0 and 1."
- Yes: "The circuit has more than two of these energies, but we only use the two lowest, as 0 and 1."

**Start from what the reader knows.** Bits first, then qubits.

**Tiny, cold, fast: compared to what?** Give one comparison they can imagine, not five numbers.
- No: "The step from 0 to 1 is tiny."
- Yes: "A single air molecule flying around your room has over a thousand times more energy than that."

**Name the obvious wrong guess and answer it.** People think the cold end is at the bottom because heat rises, so the text says why that isn't it.

**Write about the subject, not about the article.**
- No: "That sentence is where most explanations stop. Here is what it stands for."

**Maths only if the point fails without it.** If it stays, say why we do it before we do it.

**Watch how it reads on the page.** "The next one is the 1" is hard to read. So are idioms like "to and fro". Many readers aren't native speakers.

## How we work on one

1. Agree on what the reader should be able to explain at the end.
2. Write a full draft. Check each fact in the source itself and list it in a sources file. A search summary doesn't count.
3. Lennart reads it once at normal speed and marks: gap (still asking "why?"), slop (says nothing), lost (had to reread), missing.
4. Fix the marks, then look for the same mistake in the rest of the text.
5. Run /unslop. If a rule there clashes with this file, this file wins.
6. Someone who knows nothing about the topic reads it and explains it back.

If a section fails twice, it may be in the wrong article.
