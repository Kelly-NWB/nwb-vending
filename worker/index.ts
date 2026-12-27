export interface Env {
  ASSETS: Fetcher;
}

const GO_PATH = /^\/go\/([a-z0-9-]+)\/?$/i;
const SLUG = /^[a-z0-9-]+$/;
const COUNTER_ORIGIN = "https://shop-counter-b9cd.apps.grok.bot";

// Special /go/<slug> destinations. Every other valid slug still 302s to COUNTER_ORIGIN.
const GO_REDIRECTS: Record<string, string> = {
  quiz: "https://nwb-quiz.apps.grok.bot",
};

function goLocation(slug: string): string {
  return GO_REDIRECTS[slug] ?? `${COUNTER_ORIGIN}/${slug}`;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const match = url.pathname.match(GO_PATH);
    if (match) {
      const slug = match[1].toLowerCase();
      if (SLUG.test(slug)) {
        return new Response(null, {
          status: 302,
          headers: {
            Location: goLocation(slug),
            "Cache-Control": "no-store",
          },
        });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
