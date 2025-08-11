# Sexta-Feira — IA (Vercel-ready)

Projeto frontend + função serverless para conectar com a OpenAI sem expor sua chave.

## Conteúdo
- `index.html`, `style.css`, `app.js` — frontend em PT-BR com botões (Falar, Parar, Limpar).
- `api/chat.js` — função serverless (Node) que faz proxy para a OpenAI. **Não coloque sua chave no código.** Defina variável de ambiente `OPENAI_API_KEY`.

## Deploy rápido no Vercel (pelo navegador)
1. Faça login no https://vercel.com
2. Crie um novo projeto e faça upload deste repositório (ou conecte ao GitHub).
3. Antes do deploy, vá em **Settings → Environment Variables** e adicione:
   - `OPENAI_API_KEY` = *sua chave da OpenAI*
4. Faça deploy. A URL será tipo `https://<seu-projeto>.vercel.app`
5. Abra no celular e teste.

## Testar localmente (opcional)
1. Instale Node.js.
2. Instale dependências:
   ```
   npm init -y
   npm install express node-fetch@2
   ```
3. Use o arquivo `api/chat-test-server.js` para rodar localmente:
   ```
   export OPENAI_API_KEY="SUA_CHAVE_AQUI"   # mac/linux
   set OPENAI_API_KEY="SUA_CHAVE_AQUI"      # windows
   node api/chat-test-server.js
   ```
4. Abra `index.html` no navegador e adapte fetch para `http://localhost:3000/api/chat` se necessário.

> ⚠️ Nunca suba sua chave diretamente no repositório público. Use variáveis de ambiente no Vercel.
