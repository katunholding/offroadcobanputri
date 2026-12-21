// Cloudflare Worker: canonical host www -> non-www (301), lalu static assets.
// Pengganti functions/_middleware.js (Pages Functions) yang membuat
// Workers Builds gagal karena proyek ini dideploy sebagai Worker.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.offroadcobanputri.com") {
      url.hostname = "offroadcobanputri.com";
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
