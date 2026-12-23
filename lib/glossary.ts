// Every term a lesson defines, one line each. lesson = "course/page" of the lesson that introduces it.
// Kept in course order here; the glossary page sorts them. glossary.test.ts checks each lesson exists and names its term.
// example + needs (the terms it builds on) are what opens under a term on the glossary page
export const terms: { term: string; lesson: string; def: string; example: string; needs?: string[] }[] = [
  // intro
  { term: "Bit", lesson: "intro/1", def: "The smallest piece of information a normal computer stores: 0 or 1.", example: "Two bits give 4 patterns:\n00   01   10   11" },
  { term: "Probability", lesson: "intro/2", def: "How likely something is, from 0 (never) to 1 (always). All outcomes add up to 1.", example: "A bent coin lands heads with probability 0.3,\nso tails has 1 − 0.3 = 0.7. Together: 1." },
  { term: "Square", lesson: "intro/2", def: "A number multiplied by itself, written with a small 2: 0.6² = 0.36.", example: "0.6² = 0.6 × 0.6 = 0.36\n(−0.5)² = 0.25   minus times minus is plus" },
  { term: "Square root", lesson: "intro/2", def: "The number that, squared, gives this one: √0.25 = 0.5.", example: "√0.25 = 0.5      because 0.5² = 0.25\n√0.5  ≈ 0.707    because 0.707² ≈ 0.5", needs: ["Square"] },
  { term: "Qubit", lesson: "intro/3", def: "A quantum bit. Measuring it gives 0 or 1, but before that it holds an amplitude for each.", example: "0.6|0⟩ + 0.8|1⟩\nmeasure it: 0 with probability 0.36, 1 with probability 0.64", needs: ["Bit", "Probability"] },
  { term: "Amplitude", lesson: "intro/3", def: "A qubit's number for one result. Its square is the probability of getting that result.", example: "0.6|0⟩ + 0.8|1⟩\n0.6² = 0.36   chance of reading 0\n0.8² = 0.64   chance of reading 1\n0.36 + 0.64 = 1", needs: ["Qubit", "Square", "Probability"] },
  { term: "Bloch sphere", lesson: "intro/3", def: "A drawing of one qubit's state as a point on a sphere: |0⟩ at the top, |1⟩ at the bottom.", example: "top: |0⟩   bottom: |1⟩\nhalfway between, on the side: |+⟩, 50/50", needs: ["Qubit", "Amplitude"] },
  { term: "Superposition", lesson: "intro/4", def: "A state where more than one result has an amplitude that isn't zero.", example: "0.6|0⟩ + 0.8|1⟩   superposition: both amplitudes there\n|0⟩               not one: the amplitude for 1 is 0", needs: ["Amplitude"] },
  { term: "|+⟩", lesson: "intro/4", def: "\"Ket plus\": 0.707|0⟩ + 0.707|1⟩, a 50/50 superposition.", example: "0.707|0⟩ + 0.707|1⟩\n0.707² ≈ 0.5 for 0, 0.5 for 1: a fair coin", needs: ["Superposition", "Square root"] },
  { term: "Measure", lesson: "intro/5", def: "The only way to get information out of a qubit: you get one result, and the qubit changes to match it.", example: "measure 0.6|0⟩ + 0.8|1⟩, get 1 (chance 0.64)\nnow the qubit is |1⟩: the 0.6 and 0.8 are gone", needs: ["Qubit", "Amplitude", "Probability"] },
  { term: "Collapse", lesson: "intro/5", def: "What measuring does to a superposition: only the measured result is left.", example: "before:  0.707|0⟩ + 0.707|1⟩\nmeasure, get 0\nafter:   |0⟩, every later measurement gives 0", needs: ["Measure", "Superposition"] },
  { term: "Logic gate", lesson: "intro/6", def: "A small part of a normal computer that changes bits, like NOT turning 0 into 1.", example: "NOT:  0 → 1\n      1 → 0", needs: ["Bit"] },
  { term: "Quantum gate", lesson: "intro/6", def: "An operation that turns a qubit's amplitudes into new amplitudes.", example: "X on 0.6|0⟩ + 0.8|1⟩   gives   0.8|0⟩ + 0.6|1⟩", needs: ["Logic gate", "Amplitude"] },
  { term: "Circuit", lesson: "intro/6", def: "A quantum program: a list of gates in order, usually ending with measurements.", example: "H on q1, then CNOT from q1 to q0, then measure:\nthe circuit that builds the Bell state", needs: ["Quantum gate", "Measure"] },
  { term: "X gate", lesson: "intro/6", def: "Swaps the two amplitudes: the quantum NOT.", example: "X on |0⟩               gives  |1⟩\nX on 0.6|0⟩ + 0.8|1⟩   gives  0.8|0⟩ + 0.6|1⟩", needs: ["Quantum gate", "Logic gate"] },
  { term: "H gate", lesson: "intro/6", def: "The Hadamard gate: turns |0⟩ into |+⟩ and |1⟩ into |−⟩, creating superpositions.", example: "new a = 0.707 × (a + b)\nnew b = 0.707 × (a − b)\non |0⟩ (a = 1, b = 0): 0.707|0⟩ + 0.707|1⟩ = |+⟩", needs: ["Quantum gate", "|+⟩"] },
  { term: "|−⟩", lesson: "intro/6", def: "\"Ket minus\": 0.707|0⟩ − 0.707|1⟩. Also 50/50, with a negative amplitude.", example: "H on |1⟩ (a = 0, b = 1):\na = 0.707 × (0 + 1) =  0.707\nb = 0.707 × (0 − 1) = −0.707\n(−0.707)² ≈ 0.5, still 50/50", needs: ["H gate", "Square"] },
  { term: "Z gate", lesson: "intro/6", def: "Leaves the amplitude of 0 alone and flips the sign of the amplitude of 1.", example: "Z on 0.707|0⟩ + 0.707|1⟩   (|+⟩)\ngives 0.707|0⟩ − 0.707|1⟩  (|−⟩)", needs: ["Quantum gate", "|+⟩", "|−⟩"] },
  { term: "Interference", lesson: "intro/7", def: "Amplitudes adding up or cancelling out, like water waves. The core trick of quantum computing.", example: "H twice on |0⟩. The second H, on a = b = 0.707:\na = 0.707 × (0.707 + 0.707) ≈ 1   added up\nb = 0.707 × (0.707 − 0.707) = 0   cancelled out", needs: ["H gate", "Amplitude"] },
  { term: "CNOT", lesson: "intro/9", def: "Controlled NOT: flips the target qubit only when the control qubit is 1.", example: "|10⟩ → |11⟩   control 1: target flips\n|00⟩ → |00⟩   control 0: nothing", needs: ["X gate", "Bit"] },
  { term: "Control", lesson: "intro/9", def: "The qubit that decides whether a controlled gate like CNOT acts.", example: "in |10⟩ the control (left digit) is 1,\nso CNOT flips the target: |11⟩", needs: ["CNOT"] },
  { term: "Target", lesson: "intro/9", def: "The qubit a controlled gate like CNOT acts on.", example: "in |10⟩ the control is 1,\nso the target (right digit) flips 0 → 1: |11⟩", needs: ["CNOT"] },
  { term: "Bell state", lesson: "intro/10", def: "0.707|00⟩ + 0.707|11⟩, made by H then CNOT: the two qubits always measure the same.", example: "|00⟩\nH on q1:           0.707|00⟩ + 0.707|10⟩\nCNOT q1 → q0:      0.707|00⟩ + 0.707|11⟩", needs: ["H gate", "CNOT"] },
  { term: "Entangled", lesson: "intro/10", def: "A state of several qubits that can't be split into one state per qubit.", example: "0.707|00⟩ + 0.707|01⟩   splits: q1 is |0⟩, q0 is |+⟩\n0.707|00⟩ + 0.707|11⟩   can't split: entangled", needs: ["Bell state", "Qubit"] },
  // qiskit
  { term: "Qiskit", lesson: "qiskit/1", def: "IBM's Python library for describing quantum circuits and running them.", example: "qc = QuantumCircuit(2)   two qubits\nqc.h(1)                  H on qubit 1\nqc.cx(1, 0)              CNOT: the Bell state", needs: ["Library", "Circuit"] },
  { term: "Library", lesson: "qiskit/1", def: "Code someone else wrote that your program can use.", example: "from qiskit import QuantumCircuit\nnow your program can build circuits,\nwithout you writing that part yourself" },
  { term: "Simulator", lesson: "qiskit/1", def: "A normal program that does the amplitude maths and pretends to be a quantum computer.", example: "2 qubits:    4 amplitudes to keep track of\n3 qubits:    8\n30 qubits:   about a billion, too many for a laptop", needs: ["Circuit", "Amplitude"] },
  { term: "Terminal", lesson: "qiskit/2", def: "A window where you type commands instead of clicking.", example: "type:     python3 --version\nanswer:   Python 3.12.4" },
  { term: "Virtual environment", lesson: "qiskit/2", def: "A folder that holds the Python libraries for one project only.", example: "python3 -m venv .venv        make it\nsource .venv/bin/activate    go into it (Mac, Linux)\n(.venv) in front of the line: you're in", needs: ["Library", "Terminal"] },
  { term: "pip", lesson: "qiskit/2", def: "Python's tool for downloading libraries.", example: "pip install qiskit\ndownloads Qiskit and the libraries it needs", needs: ["Library", "Terminal"] },
  { term: "Sampler", lesson: "qiskit/4", def: "Runs a circuit and returns the measured patterns, like a real quantum computer.", example: "the Bell circuit, run 1000 times:\n{'11': 517, '00': 483}\nonly counts come back, never the amplitudes", needs: ["Circuit", "Measure", "Shot"] },
  { term: "Shot", lesson: "qiskit/4", def: "One run of a circuit: build the state, measure it, write down the pattern.", example: "shots=1000 on the Bell state:\n517 shots gave 11, 483 gave 00\nmore shots: the shares get closer to 0.5 each", needs: ["Circuit", "Measure"] },
  // quantum-algorithms
  { term: "Dirac notation", lesson: "quantum-algorithms/1", def: "The standard way to write quantum states, with kets like |0⟩.", example: "in words:   amplitude 0.6 for 0, amplitude 0.8 for 1\nin Dirac:   |ψ⟩ = 0.6|0⟩ + 0.8|1⟩", needs: ["Ket"] },
  { term: "Ket", lesson: "quantum-algorithms/1", def: "A name for a state wrapped in | and ⟩, like |0⟩ or |+⟩.", example: "|0⟩   |1⟩   |+⟩   |01⟩      what's inside is only a name\n|ψ⟩ = 0.6|0⟩ + 0.8|1⟩     ψ (\"psi\") names a whole state", needs: ["Qubit", "Amplitude"] },
  { term: "Vector", lesson: "quantum-algorithms/1", def: "A column of numbers. A qubit's state is a vector of its amplitudes.", example: "0.6|0⟩ + 0.8|1⟩ = ┌ 0.6 ┐   amplitude for 0\n                  └ 0.8 ┘   amplitude for 1", needs: ["Ket", "Amplitude"] },
  { term: "Matrix", lesson: "quantum-algorithms/1", def: "A table of numbers. Every gate is one; plural matrices.", example: "X = ┌ 0  1 ┐\n    └ 1  0 ┘\n\nX on ┌ 0.6 ┐ = ┌ 0×0.6 + 1×0.8 ┐ = ┌ 0.8 ┐\n     └ 0.8 ┘   └ 1×0.6 + 0×0.8 ┘   └ 0.6 ┘", needs: ["Vector", "Quantum gate"] },
  { term: "Tensor product", lesson: "quantum-algorithms/1", def: "The sign ⊗, meaning \"these qubits side by side\": |0⟩ ⊗ |1⟩ = |01⟩.", example: "q1 is |0⟩, q0 is |+⟩:\n|0⟩ ⊗ (0.707|0⟩ + 0.707|1⟩)\n= 0.707|00⟩ + 0.707|01⟩", needs: ["Ket", "Superposition"] },
  { term: "Bra", lesson: "quantum-algorithms/1", def: "The mirrored symbol ⟨ψ|. ⟨0|ψ⟩ is the amplitude of 0 in ψ.", example: "|ψ⟩ = 0.6|0⟩ + 0.8|1⟩\n⟨0|ψ⟩ = 0.6\n⟨1|ψ⟩ = 0.8", needs: ["Ket", "Amplitude"] },
  { term: "Phase", lesson: "quantum-algorithms/2", def: "The sign of an amplitude (in general an angle). In these courses: positive or negative.", example: "0.707 and −0.707: same size, opposite phase\n0.707² = (−0.707)² ≈ 0.5   measuring can't see it", needs: ["Amplitude", "Square"] },
  { term: "Global phase", lesson: "quantum-algorithms/2", def: "A sign in front of the whole state. It changes no measurement, so it means nothing.", example: " 0.6|0⟩ + 0.8|1⟩    0.36 and 0.64\n−0.6|0⟩ − 0.8|1⟩    0.36 and 0.64\nthe same results after every gate, too", needs: ["Phase"] },
  { term: "Relative phase", lesson: "quantum-algorithms/2", def: "A sign between parts of a state, like |+⟩ vs |−⟩. H turns it into something you can measure.", example: "0.707|0⟩ + 0.707|1⟩   H gives |0⟩: always 0\n0.707|0⟩ − 0.707|1⟩   H gives |1⟩: always 1", needs: ["Phase", "|+⟩", "|−⟩", "H gate"] },
  { term: "Complex number", lesson: "quantum-algorithms/2", def: "The general kind of amplitude, whose phase can be any angle, not just plus or minus.", example: "phase   0°     +0.707\nphase  90°      0.707i    (i: the sign for a quarter turn)\nphase 180°     −0.707", needs: ["Phase"] },
  { term: "Phase kickback", lesson: "quantum-algorithms/3", def: "A controlled gate changing the phase of its control instead of the target.", example: "control |+⟩, target |−⟩, then CNOT:\nbefore:   |+⟩ ⊗ |−⟩\nafter:    |−⟩ ⊗ |−⟩\nthe control changed, the target didn't", needs: ["CNOT", "Relative phase", "Tensor product"] },
  { term: "Constant", lesson: "quantum-algorithms/4", def: "A function with the same output for every input.", example: "always 0:   f(0) = 0   f(1) = 0\nalways 1:   f(0) = 1   f(1) = 1", needs: ["Bit"] },
  { term: "Balanced", lesson: "quantum-algorithms/4", def: "A function that outputs 0 for half the inputs and 1 for the other half.", example: "f(x) = x:       f(0) = 0   f(1) = 1\nf(x) = NOT x:   f(0) = 1   f(1) = 0", needs: ["Bit"] },
  { term: "Query", lesson: "quantum-algorithms/4", def: "One use of a function: put an input in, get the output.", example: "ask for f(0), get 0:   \"always 0\" and f(x) = x both fit\nask for f(1), get 1:   it's f(x) = x\ntwo queries to be sure", needs: ["Bit"] },
  { term: "XOR", lesson: "quantum-algorithms/4", def: "The sign ⊕: adds bits with 1 ⊕ 1 = 0. y ⊕ 1 flips y.", example: "0 ⊕ 0 = 0     1 ⊕ 0 = 1\n0 ⊕ 1 = 1     1 ⊕ 1 = 0", needs: ["Bit"] },
  { term: "Oracle", lesson: "quantum-algorithms/4", def: "A circuit U_f that computes a function f, flipping an extra qubit when f(x) is 1.", example: "f(x) = x as a circuit: CNOT from x to the extra qubit y\nx = 0:   y stays\nx = 1:   y flips", needs: ["Circuit", "CNOT", "XOR", "Query"] },
  { term: "Phase oracle", lesson: "quantum-algorithms/4", def: "An oracle that puts a minus sign on the inputs where f(x) = 1.", example: "f(x) = x, the extra qubit in |−⟩:\nbefore:   0.707|0⟩ + 0.707|1⟩\nafter:    0.707|0⟩ − 0.707|1⟩     minus where f(x) = 1", needs: ["Oracle", "Phase kickback"] },
  { term: "Deutsch's algorithm", lesson: "quantum-algorithms/5", def: "Tells constant from balanced with one query, where a normal computer needs two.", example: "x starts as |+⟩, then one query to the phase oracle:\nconstant:   x is still |+⟩, H gives 0\nbalanced:   x is now |−⟩, H gives 1", needs: ["Phase oracle", "Constant", "Balanced", "Interference"] },
  { term: "Deutsch–Jozsa", lesson: "quantum-algorithms/5", def: "Deutsch's algorithm for several input bits: still one query.", example: "2 input bits, one query:\nmeasure 00:              constant\nmeasure anything else:   balanced\na normal computer needs up to 3 queries to be sure", needs: ["Deutsch's algorithm"] },
  { term: "Bernstein–Vazirani", lesson: "quantum-algorithms/6", def: "Reads a hidden bit string s out of an oracle in one query, with the Deutsch–Jozsa circuit.", example: "hidden s = 101\nnormal computer:   ask x = 001, 010, 100: 3 queries\nquantum:           1 query, measure 101", needs: ["Phase oracle", "Deutsch–Jozsa"] },
];

// "Bell state" → "bellstate": the term's anchor in its lesson ("term-…"); "" for |+⟩ and |−⟩
export const termKey = (term: string) => term.replace(/[^a-z]/gi, "").toLowerCase();

// its anchor on /glossary: the key, or a name for |+⟩ and |−⟩
export const termId = (term: string) => termKey(term) || (term.includes("+") ? "ket-plus" : "ket-minus");

// everything a term rests on below its own `needs`, basics first (the list is in course order)
export function below(term: string): string[] {
  const needs = (t: string) => terms.find((x) => x.term === t)?.needs ?? [];
  const seen = new Set<string>();
  const walk = (t: string) => needs(t).forEach((n) => { if (!seen.has(n)) { seen.add(n); walk(n); } });
  walk(term);
  return terms.map((t) => t.term).filter((t) => seen.has(t) && t !== term && !needs(term).includes(t));
}

// the glossary key a **bold** phrase in a lesson stands for, or undefined: "amplitudes" → "amplitude", "matrices" → "matrix"
export function boldTerm(phrase: string) {
  const b = termKey(phrase);
  if (!b) return undefined;
  return keys.find((t) => b === t || b === `${t}s` || b === `${t}es` || (t.length > 4 && b.startsWith(t.slice(0, -1)) && b.length <= t.length + 3));
}
const keys = terms.map((t) => termKey(t.term)).filter(Boolean);
