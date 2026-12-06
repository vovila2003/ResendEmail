// server.js
const express = require('express');
const { Resend } = require('resend');

const app = express();
app.use(express.json({ limit: '35mb' })); // Разбор JSON-тел запросов

// Получение ключа из переменных окружения (настроенных на Render)
const resend = new Resend(process.env.RESEND_API_KEY);

// Это будет интерфейсом, который вызывает Unity
app.post('/api/send-email', async (req, res) => {
  try {
    const { to, subject, body } = req.body;

    if (!to || !subject || !body) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const { data, error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>', // Временно используем тестовый адрес
      to: 'hgiGamesSupprt@gmail.com',
      subject: subject,
      html: `<p>${body}</p>`,
    });

    if (error) {
      console.error('Resend error:', error);
      return res.status(500).json({ error: error.message });
    }

    res.status(200).json({ success: true, id: data.id });
  } catch (error) {
    console.error('Server error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Ключевой момент: прослушивание порта, назначенного Render
const port = process.env.PORT || 3000;
app.listen(port, '0.0.0.0', () => {
  console.log(`Server running on port ${port}`);
});
