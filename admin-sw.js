// Phạm vi chỉ gồm trang Admin. Không lưu tài khoản, dữ liệu quản trị hay yêu cầu API.
const adminURL = new URL('./admin.html', self.location.href);
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.mode !== 'navigate' || req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== adminURL.origin || url.pathname !== adminURL.pathname) return;
  event.respondWith(fetch(req, {cache: 'no-store'}).catch(() => new Response(
    `<!doctype html><html lang="vi"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f6f8fc"><title>Social Pro Admin · Mất kết nối</title>
    <style>
    *{box-sizing:border-box}body{margin:0;min-height:100vh;min-height:100dvh;display:grid;place-items:center;background:#f6f8fc;font:16px/1.6 system-ui;color:#132343;text-align:center;padding:20px}
    main{max-width:360px;background:white;border:1px solid #e4eaf5;border-radius:22px;padding:32px 24px}
    svg{color:#2663eb}small{display:block;color:#315eca;font-weight:600;margin-top:10px}
    h1{font-size:23px;margin:12px 0 0}p{color:#576b86;margin:10px 0 24px}
    a{display:block;background:#245ee8;border-radius:12px;color:white;text-decoration:none;padding:12px;font-weight:600}
    </style></head><body><main><svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
    <path d="M2 2l20 20M2 8a16 16 0 0 1 3-2m5-2a16 16 0 0 1 12 4M5 12a11 11 0 0 1 4-2m6-1a12 12 0 0 1 4 3M8.5 16a5.5 5.5 0 0 1 7 0M12 20h.01"/></svg>
    <small>Social Pro Admin</small><h1>Chưa có kết nối</h1>
    <p>Kiểm tra Wi-Fi hoặc dữ liệu di động rồi mở lại trang quản trị.</p>
    <a href="./admin.html">Thử lại</a></main></body></html>`,
    {headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )));
});
