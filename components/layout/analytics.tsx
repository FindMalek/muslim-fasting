import Script from "next/script"

// Umami on the homelab. Renders nothing until both values are set at build.
export function Analytics() {
  if (
    !process.env.NEXT_PUBLIC_UMAMI_URL ||
    !process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID
  )
    return null

  return (
    <Script
      src={`${process.env.NEXT_PUBLIC_UMAMI_URL}/script.js`}
      data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
      // Query strings (tokens, UTM tags) never reach Umami as page views.
      data-exclude-search="true"
      strategy="afterInteractive"
    />
  )
}
