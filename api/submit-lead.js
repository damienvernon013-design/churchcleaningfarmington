export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = process.env.CRM_API_TOKEN;
  if (!token) {
    console.error('CRM_API_TOKEN is not configured');
    return res.status(500).json({ error: 'Server misconfiguration' });
  }

  const body = req.body || {};
  const customer = body.customer || {};

  const payload = {
    zip: '55301',
    customer: {
      company_name: String(customer.company_name || '').slice(0, 200),
      first_name: String(customer.first_name || '').slice(0, 100),
      last_name: 'Quote Request',
      phone: String(customer.phone || '').slice(0, 30),
      email: String(customer.email || '').slice(0, 200),
      address: '',
      service_address: '',
      notes: String(customer.notes || '').slice(0, 2000),
    },
    industry: 23,
    number_of_quotes: '1',
    utm_source: String(body.utm_source || '').slice(0, 100),
  };

  if (!payload.customer.first_name || !payload.customer.phone || !payload.customer.email) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const crmResponse = await fetch('https://thequotemasters.com/crm_api/api.php?action=push_lead', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    if (crmResponse.ok || crmResponse.status === 201) {
      return res.status(200).json({ ok: true });
    }
    return res.status(502).json({ error: 'CRM submission failed' });
  } catch (err) {
    console.error('Lead submission error:', err);
    return res.status(502).json({ error: 'CRM submission failed' });
  }
}
