/** JSX for Next.js `ImageResponse` (rendered at 1200×630). */
export function OgShareCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "row",
        alignItems: "stretch",
        background: "#0a0a0f",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 560,
          height: 420,
          background:
            "radial-gradient(circle at 30% 30%, rgba(124, 58, 237, 0.35) 0%, transparent 55%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 0,
          bottom: 0,
          width: 700,
          height: 500,
          background:
            "radial-gradient(circle at 70% 70%, rgba(236, 72, 153, 0.22) 0%, transparent 50%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 120,
          top: 80,
          width: 400,
          height: 400,
          background:
            "radial-gradient(circle at 50% 50%, rgba(251, 146, 60, 0.14) 0%, transparent 45%)",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: 72,
          paddingRight: 56,
          flex: 1,
          zIndex: 1,
          maxWidth: 780,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: "-0.045em",
            lineHeight: 1,
            color: "#fafafa",
            fontFamily:
              'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          <span>Shelf</span>
          <span style={{ color: "#a78bfa" }}>Reel</span>
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 36,
            fontWeight: 600,
            letterSpacing: "-0.03em",
            lineHeight: 1.25,
            color: "rgba(250, 250, 250, 0.92)",
            fontFamily:
              'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          One product. Every channel. 90 seconds.
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 24,
            fontWeight: 500,
            lineHeight: 1.4,
            color: "rgba(250, 250, 250, 0.55)",
            maxWidth: 620,
            fontFamily:
              'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          }}
        >
          AI video for TikTok Shop, Shopify, Meta & YouTube Shorts — native per
          platform.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          paddingRight: 72,
          zIndex: 1,
          gap: 18,
        }}
      >
        <div
          style={{
            width: 22,
            height: 280,
            borderRadius: 12,
            background: "linear-gradient(180deg, #7c3aed 0%, #6d28d9 100%)",
            opacity: 0.85,
          }}
        />
        <div
          style={{
            width: 22,
            height: 316,
            borderRadius: 12,
            background:
              "linear-gradient(180deg, rgba(124, 58, 237, 0.45) 0%, rgba(167, 139, 250, 0.25) 100%)",
            opacity: 0.77,
          }}
        />
        <div
          style={{
            width: 22,
            height: 352,
            borderRadius: 12,
            background: "linear-gradient(180deg, #7c3aed 0%, #6d28d9 100%)",
            opacity: 0.69,
          }}
        />
        <div
          style={{
            width: 22,
            height: 388,
            borderRadius: 12,
            background:
              "linear-gradient(180deg, rgba(124, 58, 237, 0.45) 0%, rgba(167, 139, 250, 0.25) 100%)",
            opacity: 0.61,
          }}
        />
      </div>
    </div>
  );
}
