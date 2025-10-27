import Counter from "./counter";

export default function Home() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Button Counter App</h1>

      <h2>Default Counter</h2>
      <Counter />

      <h2>Custom Counter (initialCount=20, initialStep=3)</h2>
      <Counter initialCount={20} initialStep={3} />
    </main>
  );
}
