export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-heading text-4xl sm:text-6xl">Quaggle</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Quaggle is your friendly neighborhood Quantum Computing one-stop shop. Get started today on your journey to the future
      </p>
      <button disabled className="mt-8 border border-border px-4 py-2 font-mono text-xs tracking-widest uppercase disabled:opacity-50">
        Coming Soon
      </button>
    </main>
  );
}
