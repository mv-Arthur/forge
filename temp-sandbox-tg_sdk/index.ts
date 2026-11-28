import { Bot } from "../tgbot_sdk/index.ts";

const apiId = Number(process.env.TG_API_ID);
const apiHash = process.env.TG_API_HASH!;
const session = process.env.TG_SESSION!;

const bot = await Bot.create({ apiId, apiHash, session });

try {
    console.log("Telegram session is ready");
} finally {
    await bot.destroy();
}
