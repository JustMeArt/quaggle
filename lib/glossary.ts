// Every term a lesson defines, one line each. lesson = "course/page" of the lesson that introduces it.
// Kept in course order here; the glossary page sorts them. glossary.test.ts checks each lesson exists and names its term.
export const terms: { term: string; lesson: string; def: string }[] = [
  // intro
  { term: "Bit", lesson: "intro/1", def: "The smallest piece of information a normal computer stores: 0 or 1." },
  { term: "Probability", lesson: "intro/2", def: "How likely something is, from 0 (never) to 1 (always). All outcomes add up to 1." },
  { term: "Square", lesson: "intro/2", def: "A number multiplied by itself, written with a small 2: 0.6² = 0.36." },
  { term: "Square root", lesson: "intro/2", def: "The number that, squared, gives this one: √0.25 = 0.5." },
  { term: "Qubit", lesson: "intro/3", def: "A quantum bit. Measuring it gives 0 or 1, but before that it holds an amplitude for each." },
  { term: "Amplitude", lesson: "intro/3", def: "A qubit's number for one result. Its square is the probability of getting that result." },
  { term: "Bloch sphere", lesson: "intro/3", def: "A drawing of one qubit's state as a point on a sphere: |0⟩ at the top, |1⟩ at the bottom." },
  { term: "Superposition", lesson: "intro/4", def: "A state where more than one result has an amplitude that isn't zero." },
  { term: "|+⟩", lesson: "intro/4", def: "\"Ket plus\": 0.707|0⟩ + 0.707|1⟩, a 50/50 superposition." },
  { term: "Measure", lesson: "intro/5", def: "The only way to get information out of a qubit: you get one result, and the qubit changes to match it." },
  { term: "Collapse", lesson: "intro/5", def: "What measuring does to a superposition: only the measured result is left." },
  { term: "Logic gate", lesson: "intro/6", def: "A small part of a normal computer that changes bits, like NOT turning 0 into 1." },
  { term: "Quantum gate", lesson: "intro/6", def: "An operation that turns a qubit's amplitudes into new amplitudes." },
  { term: "Circuit", lesson: "intro/6", def: "A quantum program: a list of gates in order, usually ending with measurements." },
  { term: "X gate", lesson: "intro/6", def: "Swaps the two amplitudes: the quantum NOT." },
  { term: "H gate", lesson: "intro/6", def: "The Hadamard gate: turns |0⟩ into |+⟩ and |1⟩ into |−⟩, creating superpositions." },
  { term: "|−⟩", lesson: "intro/6", def: "\"Ket minus\": 0.707|0⟩ − 0.707|1⟩. Also 50/50, with a negative amplitude." },
  { term: "Z gate", lesson: "intro/6", def: "Leaves the amplitude of 0 alone and flips the sign of the amplitude of 1." },
  { term: "Interference", lesson: "intro/7", def: "Amplitudes adding up or cancelling out, like water waves. The core trick of quantum computing." },
  { term: "CNOT", lesson: "intro/9", def: "Controlled NOT: flips the target qubit only when the control qubit is 1." },
  { term: "Control", lesson: "intro/9", def: "The qubit that decides whether a controlled gate like CNOT acts." },
  { term: "Target", lesson: "intro/9", def: "The qubit a controlled gate like CNOT acts on." },
  { term: "Bell state", lesson: "intro/10", def: "0.707|00⟩ + 0.707|11⟩, made by H then CNOT: the two qubits always measure the same." },
  { term: "Entangled", lesson: "intro/10", def: "A state of several qubits that can't be split into one state per qubit." },
  // qiskit
  { term: "Qiskit", lesson: "qiskit/1", def: "IBM's Python library for describing quantum circuits and running them." },
  { term: "Library", lesson: "qiskit/1", def: "Code someone else wrote that your program can use." },
  { term: "Simulator", lesson: "qiskit/1", def: "A normal program that does the amplitude maths and pretends to be a quantum computer." },
  { term: "Terminal", lesson: "qiskit/2", def: "A window where you type commands instead of clicking." },
  { term: "Virtual environment", lesson: "qiskit/2", def: "A folder that holds the Python libraries for one project only." },
  { term: "pip", lesson: "qiskit/2", def: "Python's tool for downloading libraries." },
  { term: "Sampler", lesson: "qiskit/4", def: "Runs a circuit and returns the measured patterns, like a real quantum computer." },
  { term: "Shot", lesson: "qiskit/4", def: "One run of a circuit: build the state, measure it, write down the pattern." },
  // quantum-algorithms
  { term: "Dirac notation", lesson: "quantum-algorithms/1", def: "The standard way to write quantum states, with kets like |0⟩." },
  { term: "Ket", lesson: "quantum-algorithms/1", def: "A name for a state wrapped in | and ⟩, like |0⟩ or |+⟩." },
  { term: "Vector", lesson: "quantum-algorithms/1", def: "A column of numbers. A qubit's state is a vector of its amplitudes." },
  { term: "Matrix", lesson: "quantum-algorithms/1", def: "A table of numbers. Every gate is one; plural matrices." },
  { term: "Tensor product", lesson: "quantum-algorithms/1", def: "The sign ⊗, meaning \"these qubits side by side\": |0⟩ ⊗ |1⟩ = |01⟩." },
  { term: "Bra", lesson: "quantum-algorithms/1", def: "The mirrored symbol ⟨ψ|. ⟨0|ψ⟩ is the amplitude of 0 in ψ." },
  { term: "Phase", lesson: "quantum-algorithms/2", def: "The sign of an amplitude (in general an angle). In these courses: positive or negative." },
  { term: "Global phase", lesson: "quantum-algorithms/2", def: "A sign in front of the whole state. It changes no measurement, so it means nothing." },
  { term: "Relative phase", lesson: "quantum-algorithms/2", def: "A sign between parts of a state, like |+⟩ vs |−⟩. H turns it into something you can measure." },
  { term: "Complex number", lesson: "quantum-algorithms/2", def: "The general kind of amplitude, whose phase can be any angle, not just plus or minus." },
  { term: "Phase kickback", lesson: "quantum-algorithms/3", def: "A controlled gate changing the phase of its control instead of the target." },
  { term: "Constant", lesson: "quantum-algorithms/4", def: "A function with the same output for every input." },
  { term: "Balanced", lesson: "quantum-algorithms/4", def: "A function that outputs 0 for half the inputs and 1 for the other half." },
  { term: "Query", lesson: "quantum-algorithms/4", def: "One use of a function: put an input in, get the output." },
  { term: "XOR", lesson: "quantum-algorithms/4", def: "The sign ⊕: adds bits with 1 ⊕ 1 = 0. y ⊕ 1 flips y." },
  { term: "Oracle", lesson: "quantum-algorithms/4", def: "A circuit U_f that computes a function f, flipping an extra qubit when f(x) is 1." },
  { term: "Phase oracle", lesson: "quantum-algorithms/4", def: "An oracle that puts a minus sign on the inputs where f(x) = 1." },
  { term: "Deutsch's algorithm", lesson: "quantum-algorithms/5", def: "Tells constant from balanced with one query, where a normal computer needs two." },
  { term: "Deutsch–Jozsa", lesson: "quantum-algorithms/5", def: "Deutsch's algorithm for several input bits: still one query." },
  { term: "Bernstein–Vazirani", lesson: "quantum-algorithms/6", def: "Reads a hidden bit string s out of an oracle in one query, with the Deutsch–Jozsa circuit." },
];

// "Bell state" → "bellstate": the term's anchor on /glossary (and "term-…" in its lesson); "" for |+⟩ and |−⟩
export const termKey = (term: string) => term.replace(/[^a-z]/gi, "").toLowerCase();

// the glossary key a **bold** phrase in a lesson stands for, or undefined: "amplitudes" → "amplitude", "matrices" → "matrix"
export function boldTerm(phrase: string) {
  const b = termKey(phrase);
  if (!b) return undefined;
  return keys.find((t) => b === t || b === `${t}s` || b === `${t}es` || (t.length > 4 && b.startsWith(t.slice(0, -1)) && b.length <= t.length + 3));
}
const keys = terms.map((t) => termKey(t.term)).filter(Boolean);
