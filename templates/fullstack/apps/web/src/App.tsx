import { greet } from "@starter/shared";

export function App() {
  return (
    <main className="shell">
      <h1>{greet("world")}</h1>
      <p>
        Edit <code>apps/web/src/App.tsx</code> to start.
      </p>
    </main>
  );
}
