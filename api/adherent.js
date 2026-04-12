module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'POST') return res.status(405).json({ success: false })
  try {
    await fetch('https://hook.eu1.make.com/qr3tf3bsqp3ci9shu5vtbqa1gchdfmi3', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.assign({ type: 'adhesion' }, req.body, { at: new Date().toISOString() })),
    })
  } catch (e) {}
  return res.status(200).json({ success: true })
}
