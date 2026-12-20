export { cn } from "cn"

// "quantum-algorithms" → "Quantum algorithms"
export const courseName = (course: string) => course[0].toUpperCase() + course.slice(1).replaceAll("-", " ");
