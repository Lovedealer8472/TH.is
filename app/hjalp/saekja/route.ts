import { promises as fs } from 'fs';

// Serves the official RustDesk 1.4.9 x64 exe (kept on the server, outside git) under a file name that
// RustDesk parses for its server settings: host, relay and the public key of Daði's own ID/relay server.
// The trailing comma keeps the key intact if the browser appends " (1)" to a duplicate download.

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EXE_PATH = process.env.HJALP_EXE_PATH || '/home/notandi/hjalp-download/rustdesk-1.4.9-x86_64.exe';
const DOWNLOAD_NAME =
  'rustdesk-host=hjalp.tolvuhvislarinn.is,relay=hjalp.tolvuhvislarinn.is,key=TBubMMi6UAb6bZG7WpAaKbKwhFvNhXKl2MG0Kr2VAv4=,.exe';

export async function GET() {
  try {
    const data = await fs.readFile(EXE_PATH);
    return new Response(new Uint8Array(data), {
      headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': `attachment; filename="${DOWNLOAD_NAME}"`,
        'Content-Length': String(data.length),
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response('Forritið fannst ekki. Hringdu í 848 6755.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}
