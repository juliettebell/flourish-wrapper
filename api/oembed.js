export default function handler(req, res) {
  const url = req.query.url;

  if (!url) {
    res.status(400).json({ error: 'Missing ?url= parameter' });
    return;
  }

  let aspectRatio = 0.5625;
  try {
    const parsed = new URL(url);
    const a = parseFloat(parsed.searchParams.get('aspect'));
    if (a > 0 && a < 5) aspectRatio = a;
  } catch (e) {}

  const width = 800;
  const height = Math.round(width * aspectRatio);

  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.json({
    type: 'rich',
    version: '1.0',
    provider_name: 'Flourish',
    provider_url: 'https://flourish.studio',
    width,
    height,
    html: `<div style="position:relative;padding-bottom:${(aspectRatio * 100).toFixed(4)}%;height:0;overflow:hidden;"><iframe src="${url}" style="position:absolute;top:0;left:0;width:100%;height:100%;border:none;" frameborder="0" scrolling="no" allowfullscreen></iframe></div>`
  });
}
