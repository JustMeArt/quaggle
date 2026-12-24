# Sources: What is a quantum computer?

Checked on 2026-12-24. Not part of the article.
Read = found in the source itself. Computed = worked out here. Conclusion = follows from the sources, but none of them says it.

| Claim in the article | Status |
|---|---|
| Other kinds use single atoms, held by electric fields or laser light | Read: [Helios](https://arxiv.org/abs/2511.05465) (trapped ions), [6100-atom array](https://arxiv.org/abs/2403.12021) (laser light) |
| Circuit about half a millimetre wide | Read: "hundreds of micrometers", [Mamin et al.](https://arxiv.org/abs/2103.09163). Half a millimetre is our round number. "Just big enough to see" is a conclusion |
| Barrier a few millionths of a millimetre thick | Read: same paper, assumes 2 nm |
| About five billion swings a second, run at about 0.02 degrees above absolute zero | Read: [Krantz et al.](https://arxiv.org/abs/1904.06560), 5 GHz and 20 mK |
| More than two energies, we use the two lowest, the barrier makes the distances uneven | Read: Krantz et al. |
| The circuit settles at 0 by itself when cold | Read: Krantz et al. |
| Air molecule has over a thousand times the energy | Computed: about 1,800 at 20 °C |
| Heat is rarely enough at 0.02 degrees | Computed: a few in a million on paper, real chips do worse |
| Aluminium superconducts at about 1.2 degrees above absolute zero | Read: [Zhao et al.](https://arxiv.org/abs/2611.40907) |
| Several discs, each colder; metal cans; vacuum inside | Read: [Krinner et al.](https://arxiv.org/abs/1806.07862), [Ong et al.](https://arxiv.org/abs/1209.1039) |
| Cables enter at the lid and run down past every disc | Read: Ong et al. |
| The fridge hangs from the lid | Read: its top flange is fixed to the support frame, [vibration study](https://arxiv.org/abs/1811.06801) |
| The chip is at the bottom to be as far from the warm lid as possible | **Conclusion.** No source found that gives this reason |
| Fridges with the coldest disc on top exist | Read: [Geffroy et al.](https://arxiv.org/abs/2608.18699) |
| Signal weakened about a million times against noise | Read: Krinner et al., 60 dB |
| Reading gives one random answer, a program makes wrong answers cancel | Read: [Aaronson](https://www.quantamagazine.org/why-is-quantum-computing-so-hard-to-explain-20210608/) |
| Each step is slower, a good algorithm makes up for it on big problems | Read: [Babbush et al.](https://arxiv.org/abs/2011.04149) |
| Simulating nature and factoring are the best known uses | Read: Babbush et al. |
| Factoring becomes finding a repeating pattern | Read: [Gidney](https://arxiv.org/abs/2505.15917), "period finding" |
| Things around the qubit can "read" it | Read: Aaronson |
| An operation on two qubits fails about once in a thousand times | Read: Helios, 8 in 10,000 on average |
| Breaking encryption takes billions of operations | Read: Gidney, 3 billion in the 2019 estimate it quotes |
| 101 qubits kept information more than twice as long | Read: [Google](https://arxiv.org/abs/2408.13687), 2.4 times |
| Under a million qubits, less than a week | Read: Gidney |
| A hundred to a thousand or so qubits today | Read: Google (105), [IBM](https://www.ibm.com/quantum/blog/quantum-roadmap-2033) (1,121, from 2023), [IBM's current chips](https://quantum.cloud.ibm.com/docs/en/guides/processor-types) (120 and 156) |

## Simplified on purpose

- Pictures: barrier far too thick, electrons far too slow, energy distances exaggerated, the pulse gets weaker by far more than drawn. The 101 qubits are the real count (49 hold the information, 48 check, 4 clean up, read in Google's paper)
- The electrons swing in pairs and as one, and the wave belongs to that shared motion, not to each electron
- "Why electrons behave like waves, physics can't answer": our wording, no source
- "Mix" can sound like a hidden 0 or 1. The qubit article has to clear that up

## For the drafts

- Two half pulses always give 1, with opposite timing always 0, reading in between makes it random: computed
- Amplitudes are complex numbers, not only plus or minus, and the chance is the distance from zero squared
