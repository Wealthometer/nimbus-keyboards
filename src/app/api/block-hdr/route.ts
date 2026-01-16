// /app/api/block-hdr/route.ts
export async function GET(request: Request) {
  return new Response('HDR files are blocked', {
    status: 403,
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}