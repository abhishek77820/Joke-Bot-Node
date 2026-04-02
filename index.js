const TelegramBot = require('node-telegram-bot-api');

const axios = require('axios');
const dotenv = require('dotenv');
dotenv.config();

const bot = new TelegramBot(process.env.TELEGRAM_TOKEN, {polling: true});



// bot.on('message', (option) => {

//                bot.sendMessage(option.chat.id, "Hello, i am a bot. I am here to tell you jokes. Just send me a message and i will reply with a joke.");

//                console.log("Message received: ",option);
// });

bot.onText(/\/joke/, async(option) => {
               const response = await axios.get('https://official-joke-api.appspot.com/random_joke');

               console.log("Joke received: ",response.data);
               const setup = response.data.setup;
               const puchline = response.data.punchline;

               bot.sendMessage(option.chat.id, setup + "\n" + puchline);

});

