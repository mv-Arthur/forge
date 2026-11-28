import { MemoryStorage, TelegramClient } from "@mtcute/node";

type BotOptions = {
    apiId: number;
    apiHash: string;
    session: string;
};

export class Bot {
    private readonly client: TelegramClient;

    private constructor(client: TelegramClient) {
        this.client = client;
    }

    static async create({ apiId, apiHash, session }: BotOptions): Promise<Bot> {
        if (!session) {
            throw new Error("A Telegram session is required");
        }

        const client = new TelegramClient({ apiId, apiHash, storage: new MemoryStorage() });
        const bot = new Bot(client);

        try {
            await client.importSession(session);
            await client.call({ _: "updates.getState" });
        } catch (error) {
            throw await cleanupAfterCreateFailure(() => bot.destroy(), error);
        }

        return bot;
    }

    destroy() {
        return this.client.destroy();
    }
}

async function cleanupAfterCreateFailure(destroy: () => Promise<void>, createError: unknown) {
    try {
        await destroy();
    } catch (cleanupError) {
        return new AggregateError([createError, cleanupError], "Failed to create the bot and close the Telegram client");
    }

    return createError;
}
