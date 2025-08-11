// Arquivo auxiliar para testar localmente a função /api/chat
// Requer express e node-fetch@2: npm install express node-fetch@2
const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.json());

app.post('/api/chat', async (req,res)=>{
  const key = process.env.OPENAI_API_KEY;
  if(!key) return res.status(500).send({error:'Missing OPENAI_API_KEY'});
  const message = req.body.message || '';
  try{
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'Authorization': `Bearer ${key}` },
      body: JSON.stringify({ model:'gpt-3.5-turbo', messages:[{role:'user', content:message}], max_tokens:250 })
    });
    const data = await r.json();
    res.json({ reply: data.choices[0].message.content });
  }catch(e){
    res.status(500).json({ error: e.message });
  }
});

app.listen(3000, ()=>console.log('Local test server on http://localhost:3000'));
