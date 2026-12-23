// Short facts for the footer's green band. Each one comes from a lesson and links to it.
// facts.test.ts checks every linked lesson exists.
export const facts: { text: string; href: string }[] = [
  { text: "Every extra qubit doubles the number of amplitudes: 3 qubits have 8, 50 qubits about a quadrillion.", href: "/courses/intro/8" },
  { text: "Measuring a qubit always gives a plain 0 or 1. You never see the amplitudes, only their effect over many runs.", href: "/courses/intro/5" },
  { text: "Amplitudes can be negative. Probabilities can't: squaring removes the sign.", href: "/courses/intro/6" },
  { text: "H twice does nothing. The two paths to |1⟩ cancel out, and that cancelling is called interference.", href: "/courses/intro/7" },
  { text: "In a Bell state each qubit on its own is a 50/50 coin, yet the two always measure the same.", href: "/courses/intro/10" },
  { text: "A simulator stores every amplitude. Around 30 qubits that's more than a laptop's memory holds.", href: "/courses/qiskit/1" },
  { text: "Qiskit counts qubits from the right: in the result 10, qubit 0 is the 0.", href: "/courses/qiskit/3" },
  { text: "Flipping the sign of both amplitudes gives a state no experiment can tell apart from the original.", href: "/courses/quantum-algorithms/2" },
  { text: "A Z gate changes nothing you can measure right away, but it changes what the next H does.", href: "/courses/quantum-algorithms/2" },
  { text: "Deutsch's algorithm (1985) was the first proof that a quantum computer can beat a normal one at anything.", href: "/courses/quantum-algorithms/5" },
  { text: "Bernstein–Vazirani reads a hidden 100-bit string in one query. A normal computer needs 100.", href: "/courses/quantum-algorithms/6" },
];
