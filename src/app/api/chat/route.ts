import { google } from "@ai-sdk/google"
import { streamText } from "ai"
import type { CoreMessage } from "ai"

// Helper function to get a detailed error message
function errorHandler(error: unknown): string {
  if (error == null) {
    return "unknown error"
  }
  if (typeof error === "string") {
    return error
  }
  if (error instanceof Error) {
    return error.message
  }
  return JSON.stringify(error)
}

export async function POST(req: Request) {
  const { messages }: { messages: CoreMessage[] } = await req.json()

  try {
    const result = await streamText({
      model: google("gemini-1.5-flash"), // Changed model to a supported ID [^2]
      messages,
      onError({ error }) {
        console.error("Stream error:", error)
      },
    })

    return result.toDataStreamResponse({
      getErrorMessage: errorHandler,
    })
  } catch (error) {
    console.error("API route error:", error)
    return new Response(JSON.stringify({ error: errorHandler(error) }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    })
  }
}

