import 'dotenv/config';
import { Bot, GrammyError, HttpError, Keyboard } from 'grammy';
import { api } from "./axios.js";
import axios from "axios";

const BOT_API_KEY = process.env.BOT_API_KEY;

if (!BOT_API_KEY) {
    throw new Error('BOT_API_KEY is not defined');
}

const bot = new Bot(BOT_API_KEY);
bot.command('start', async (ctx) => {
        await ctx.reply("Please share your phone number:", {
            reply_markup: new Keyboard()
                .requestContact("📱 Share phone number")
                .oneTime()
                .resized()
        });
    }
);

bot.on("message:contact", async (ctx) => {
    if (!ctx.chat) {
        return await ctx.reply("Error getting ctx.chat")
    }
    const phone = ctx.message.contact.phone_number;
    const chat_id = ctx.chat.id;
    const user = ctx.from;

    const data = {
        phone: "+" + phone,
        telegramUserId: user.id,
        telegramChatId: chat_id,
        telegramUsername: user.username,
        telegramLanguageCode: user.language_code,
        lastname: user.last_name ?? "",
        firstname: user.first_name,
        isBot: user.is_bot
    };
    console.log("data123", data);

    try {
        const res = await api.post('/auth/sign-up', data);
        console.log("data", data);
        await ctx.reply(JSON.stringify(res.data, null, 2))
    } catch (error) {
        if (axios.isAxiosError(error)) {
            const response = error?.response;
            const statusCode = response?.status
            const data = response?.data
            if (statusCode === 409) {
                await ctx.reply(data.message);
            }
        }
    }
});

bot.on('message:text', (ctx) => {
    ctx.reply(ctx.message.text);
});

bot.catch((err) => {
    const ctx = err.ctx;
    console.error(`Error while handling update ${ctx.update.update_id}:`);
    const e = err.error;

    if (e instanceof GrammyError) {
        console.error('Error in request:', e.description);
    } else if (e instanceof HttpError) {
        console.error('Could not contact Telegram:', e);
    } else {
        console.error('Unknown error:', e);
    }
});

async function startBot() {
    try {
        bot.start();
        console.log('Bot started');
    } catch (error) {
        console.error('Error in startBot:', error);
    }
}

startBot();
