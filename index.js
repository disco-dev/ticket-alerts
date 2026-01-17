import {config} from 'dotenv';
config();

import TelegramBot from 'node-telegram-bot-api';
import { scrape } from './scrapeStubhub.js';

const bot = new TelegramBot(process.env.TELEGRAM_TOKEN, {polling: true});

bot.onText('/start', (msg) => {
  console.log('starting!');
  const chatId = msg.chat.id;

  // send back the matched "whatever" to the chat
  bot.sendMessage(chatId, 'TicketsBot started. Finger up for a miracle!');

  const stubhub3 = 'https://www.stubhub.com/phish-las-vegas-tickets-5-2-2026/event/159989151/?quantity=3&sections=1777151,1777157,1777156,1777152,1777153,1777126,1777155,1777154,1777140,1777148,1777142,1777143,1777141,1777150,1777147,1777149,1777146,1777145&ticketClasses=8152,17690'
  const stubhub4 = 'https://www.stubhub.com/phish-las-vegas-tickets-5-2-2026/event/159989151/?quantity=4&sections=1777151,1777157,1777156,1777152,1777153,1777126,1777155,1777154,1777140,1777148,1777142,1777143,1777141,1777150,1777147,1777149,1777146,1777145&ticketClasses=8152,17690'

  scrape([stubhub3, stubhub4], bot, chatId);
});
