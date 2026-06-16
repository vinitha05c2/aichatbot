exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const responses = {
    "hello": "Hi! How can I help you?",
    "hi": "Hello there!",
    "how are you": "I'm fine. Thanks for asking!",
    "your name": "I am an AI Chatbot.",
    "bye": "Goodbye! Have a great day!"
  };

  let message = '';
  const contentType = event.headers['content-type'] || '';

  if (contentType.includes('application/x-www-form-urlencoded')) {
    const params = new URLSearchParams(event.body);
    message = (params.get('message') || '').toLowerCase();
  } else if (contentType.includes('application/json')) {
    const body = JSON.parse(event.body || '{}');
    message = (body.message || '').toLowerCase();
  } else if (contentType.includes('multipart/form-data')) {
    const boundary = contentType.split('boundary=')[1];
    if (boundary) {
      const parts = event.body.split('--' + boundary);
      for (const part of parts) {
        if (part.includes('name="message"')) {
          const lines = part.split('\r\n');
          message = lines[lines.length - 2].toLowerCase();
          break;
        }
      }
    }
  }

  const reply = responses[message] || "Sorry, I don't understand that.";

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ reply }),
  };
};
