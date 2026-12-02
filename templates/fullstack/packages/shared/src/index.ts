export type Health = {
  status: "ok";
};

export function greet(name: string): string {
  return `Hello, ${name}.`;
}

export function health(): Health {
  return { status: "ok" };
}
