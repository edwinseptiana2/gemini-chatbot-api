const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');
const API_URL = 'http://localhost:3000/api/chat';

function appendMessage(sender, content, isHtml = false) {
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  if (isHtml) {
    msg.innerHTML = content;
  } else {
    msg.textContent = content;
  }
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage('user', userMessage);
  input.value = '';

  const thinkingMessage = appendMessage('bot', 'Gemini is thinking...');

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        conversation: [{ role: 'user', text: userMessage }],
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to get response from server.');
    }

    const data = await response.json();

    if (data.result) {
      thinkingMessage.innerHTML = marked.parse(data.result);
    } else {
      thinkingMessage.textContent = 'Sorry, no response received.';
    }
  } catch (error) {
    console.error('Error:', error);
    if (thinkingMessage) {
      thinkingMessage.textContent = error.message || 'An unexpected error occurred.';
    } else {
      appendMessage('bot', error.message || 'An unexpected error occurred.');
    }
  }
});
