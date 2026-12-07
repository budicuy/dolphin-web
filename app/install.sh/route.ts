const UPSTREAM_INSTALL_SCRIPT_URL =
  "https://raw.githubusercontent.com/budicuy/dolphin-launcher/main/scripts/install.sh";

export async function GET() {
  try {
    const res = await fetch(UPSTREAM_INSTALL_SCRIPT_URL, {
      headers: {
        "User-Agent": "dolphin-web",
      },
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      return new Response("Failed to fetch install.sh from GitHub\n", {
        status: 502,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    const script = await res.text();
    return new Response(script, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control":
          "public, max-age=1800, s-maxage=1800, stale-while-revalidate=3600",
      },
    });
  } catch {
    return new Response("Failed to fetch install.sh from GitHub\n", {
      status: 502,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }
}
