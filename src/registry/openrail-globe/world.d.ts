export function mount(
  canvas: HTMLCanvasElement,
  opts: Record<string, unknown>,
): Promise<{ dispose(): void; setColors(c: Record<string, string>): void }>;
