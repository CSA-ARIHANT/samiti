const { neon } = require('@neondatabase/serverless');

module.exports = async (req, res) => {
  // Temporary gate until mobile+OTP login is added: members must know the samiti access code.
  if (!process.env.ACCESS_CODE || req.headers['x-access-code'] !== process.env.ACCESS_CODE) {
    return res.status(401).json({ error: 'Access code required' });
  }
  try {
    const sql = neon(process.env.DATABASE_URL);
    const sector = req.query.sector ? parseInt(req.query.sector, 10) : null;
    const q = req.query.q ? `%${String(req.query.q).trim()}%` : null;
    // swaghoshit_rashi is deliberately NOT returned here (private to member + committee).
    const rows = await sql`
      select id, name, sector, block, house_no, mobile, whatsapp
      from members
      where (${sector}::int is null or sector = ${sector})
        and (${q}::text is null or name ilike ${q} or house_no ilike ${q} or mobile like ${q})
      order by sector, block, house_no`;
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
};
