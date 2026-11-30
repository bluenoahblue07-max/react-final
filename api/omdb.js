export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ Response: 'False', Error: 'Method not allowed.' })
  }

  const apiKey = process.env.OMDB_API_KEY || process.env.VITE_OMDB_API_KEY
  if (!apiKey) {
    return res.status(500).json({
      Response: 'False',
      Error: 'OMDb API key is not configured on the server.'
    })
  }

  const params = new URL(req.url, 'http://localhost').searchParams
  params.set('apikey', apiKey)

  let upstream
  try {
    upstream = await fetch(`https://www.omdbapi.com/?${params}`)
  } catch {
    return res.status(502).json({
      Response: 'False',
      Error: 'Unable to reach OMDb.'
    })
  }

  let data
  try {
    data = await upstream.json()
  } catch {
    return res.status(502).json({
      Response: 'False',
      Error: 'OMDb returned an invalid response.'
    })
  }

  return res.status(upstream.status).json(data)
}
