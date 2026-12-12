import bot from './assets/bot.svg';
import user from './assets/user.svg';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:5000';

const renderMarkdown = (text) => DOMPurify.sanitize(marked.parse(text));

const form = document.querySelector('form');
const chatContainer = document.querySelector('#chat-container');

let loadInterval;

//# FUNCTIONS

// to show "..." while loading message from bot
const loader = (element) => {
  element.textContent = '';

  loadInterval = setInterval(() => {
    element.textContent += '.';

    if (element.textContent.length > 3) {
      element.textContent = '';
    }
  }, 300);
};

// to generate unique id for each bot message to be able to select it while loading
const generateUniqueID = () => {
  // use date to generate unique id
  const timestamp = new Date().getTime();

  // use random number to generate unique id
  const random = Math.floor(Math.random() * 1000000000);

  // combine both to generate unique id
  return `id-${timestamp}-${random}`;
};

// reveal the reply progressively, re-rendering the markdown each step
const typeMessage = (message, element) => {
  element.innerHTML = '';
  let index = 0;
  const step = 2; // characters revealed per tick

  const typing = setInterval(() => {
    index = Math.min(index + step, message.length);
    element.innerHTML = renderMarkdown(message.slice(0, index));
    chatContainer.scrollTop = chatContainer.scrollHeight;

    if (index >= message.length) {
      clearInterval(typing);
    }
  }, 15);
};

// how to create a random number in javascript

// to show chat message by user or bot
const chatMessage = (isBot, msg, uniqueId) => {
  return `
    <article class="wrapper ${isBot && 'bot'}">
      <div class="chat">
        <div class="profile">
          <img src="${isBot ? bot : user}" alt="${isBot ? bot : user}" />
        </div>

        <div class="message" id="${uniqueId}">
          ${msg}
        </div>
      </div>
    </article>
    `;
};

// to handle form submit
const handleSubmit = async (e) => {
  e.preventDefault();

  // get user's text
  const data = new FormData(form);

  // user's text
  chatContainer.innerHTML += chatMessage(false, data.get('prompt'));
  form.reset();

  // bot's text
  const uniqueId = generateUniqueID();
  chatContainer.innerHTML += chatMessage(true, '', uniqueId);
  chatContainer.scrollTop = chatContainer.scrollHeight;

  // show "..." while loading message from bot
  const botMessageContainer = document.querySelector(`#${uniqueId}`);
  loader(botMessageContainer);

  // get bot's response from server
  const response = await fetch(SERVER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ prompt: data.get('prompt') }),
  });
  console.log(data.get('prompt'));

  // remove "..." after loading message from bot
  clearInterval(loadInterval);
  botMessageContainer.textContent = '';

  // show bot's response letter by letter
  if (response.ok) {
    const botResponse = await response.json();
    typeMessage(botResponse.message.trim(), botMessageContainer);
  } else {
    const err = await response.text();
    botMessageContainer.textContent = 'Something went wrong. Please try again.';
    alert(err);
    console.log(err);
  }
};

//# EVENT LISTENERS
form.addEventListener('submit', handleSubmit);
form.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    handleSubmit(e);
  }
});
