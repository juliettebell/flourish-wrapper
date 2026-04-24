export default function handler(req, res) {
  const id = (req.query.id || '').replace(/[^a-zA-Z0-9_-]/g, '');
  const aspectRatio = parseFloat(req.query.aspect) || 0.5625; // default 16:9

  if (!id) {
    res.status(400).send('Missing ?id= — example: /embed?id=2038977');
    return;
  }

  const host = req.headers.host;
  const selfUrl = `https://${host}/embed?id=${id}&aspect=${aspectRatio}`;
  const oembedUrl = `https://${host}/oembed?url=${encodeURIComponent(selfUrl)}`;
  const paddingBottom = (aspectRatio * 100).toFixed(4) + '%';

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Frame-Options', 'ALLOWALL');
  res.send(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="alternate" type="application/json+oembed" href="${oembedUrl}" title="Flourish Visualization">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: 100%; background: #fff; }
    .wrapper { position: relative; width: 100%; padding-bottom: ${paddingBottom}; height: 0; }
    .wrapper .flourish-embed { position: absolute; top: 0; left: 0; width: 100% !important; height: 100% !important; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="flourish-embed" data-src="visualisation/${id}">
      <script src="https://public.flourish.studio/resources/embed.js"></script>
    </div>
  </div>
</body>
</html>`);
}
