const fetch = require('node-fetch');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Only POST' });
    return;
  }
  const body = req.body;
  const message = body.message || '';
  if(!message){
    res.status(400).json({ error: 'No message' });
    return;
  }

  const key = process.env.OPENAI_API_KEY;
  if(!key){
    res.status(500).json({ error: 'Server missing OPENAI_API_KEY' });
    return;
  }

  try{
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type':'application/json',
        'Authorization': `Bearer ${key}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: message }],
        max_tokens: 250,
        temperature: 0.7
      })
    });
    const data = await r.json();
    const reply = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) ? data.choices[0].message.content : null;
    res.status(200).json({ reply });
  }catch(err){
    res.status(500).json({ error: err.message });
  }
};
