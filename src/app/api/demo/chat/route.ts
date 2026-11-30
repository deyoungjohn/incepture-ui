import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  let prompt = "";
  try {
    const body = (await req.json()) as { prompt?: string };
    prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  } catch {
    return new Response("Invalid JSON payload", { status: 400 });
  }

  if (!prompt) {
    return new Response("Prompt is required", { status: 400 });
  }

  const reply = [
    `Received "${prompt}". `,
    "This response is streaming chunk-by-chunk from a Next.js App Router Route Handler ",
    "running on a remote server (Vercel serverless or Node runtime). ",
    "Replace this generator with OpenAI, Gemini, or Anthropic SDK calls in your hackathon repo.",
  ].join("");

  const words = reply.split(" ");
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 0; i < words.length; i++) {
        const piece = (i === 0 ? "" : " ") + words[i];
        controller.enqueue(encoder.encode(piece));
        await new Promise((resolve) => setTimeout(resolve, 28));
      }
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
