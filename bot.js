const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const { OpenAI } = require('openai');

// Configura tu clave de OpenAI
const openai = new OpenAI({
  apiKey: 
});

// Inicia sesión con autenticación local (usando Chrome instalado)
const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: false,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  }
});

client.on('qr', qr => {
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log('✅ Bot de WhatsApp conectado y funcionando');
});

client.on('message', async message => {
  if (message.fromMe) return;

  try {
    const respuestaIA = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: 'Eres un asistente útil que responde de forma clara y amigable.' },
        { role: 'user', content: message.body }
      ],
    });

    const respuesta = respuestaIA.choices[0].message.content;
    await message.reply(respuesta);
  } catch (err) {
    console.error('❌ Error al procesar mensaje:', err);
    await message.reply('Hubo un error al responder. Intenta más tarde.');
  }
});

client.initialize();
