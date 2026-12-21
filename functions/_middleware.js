// Canonical host: www -> non-www (301), path dan query dipertahankan.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "www.offroadcobanputri.com") {
    url.hostname = "offroadcobanputri.com";
    url.protocol = "https:";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
