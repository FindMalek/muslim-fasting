import type { Instrumentation } from "next"

// Traces go to OpenObserve, server errors to GlitchTip. Each stays off until its env is set.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./instrumentation.node")
  }
}

export const onRequestError: Instrumentation.onRequestError = async (
  error,
  request,
  context
) => {
  // A positive check, so the edge build drops the Node-only import.
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.GLITCHTIP_DSN) {
    const { captureRequestError } = await import("./instrumentation.node")
    await captureRequestError(error, request, context)
  }
}
