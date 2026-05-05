import "dotenv/config";
import { Bot } from "grammy";

const token = process.env.BOT_TOKEN;
if (!token) throw new Error("BOT_TOKEN is not defined in .env file");

const bot = new Bot(token);

// Команда /start
bot.command("start", (ctx) => {
    return ctx.reply(
        "Привіт! 👋 Я ваш персональний асистент.\n\n" +
        "Я можу приймати ваші команди та відповідати на повідомлення. " +
        "Використовуйте /help, щоб побачити, що я вмію."
    );
});

// Команда /help
bot.command("help", (ctx) => {
    return ctx.reply(
        "Доступні команди:\n" +
        "/start - Привітання та опис бота\n" +
        "/joke  - Розповісти анекдот про програмістів\n" +
        "/help  - Список всіх команд"
    );
});

// Нова команда /joke
bot.command("joke", (ctx) => {
    const jokes = [
        "Чому програмісти люблять темну тему? Бо світло притягує баги! 🪲",
        "Скільки програмістів потрібно, щоб закрутити лампочку? Жодного, це апаратна проблема. 💡",
        "Програміст лягає спати і ставить на тумбочку дві склянки. Одну з водою — на випадок, якщо захоче пити. Другу порожню — на випадок, якщо не захоче. 🥤",
        "Син запитує батька-програміста: \n— Тату, чому сонце щодня встає на сході і сідає на заході? \n— Працює? Нічого не чіпай! ☀️"
    ];
    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    return ctx.reply(randomJoke);
});

// Обробка текстових повідомлень з "розумними" реакціями
bot.on("message:text", (ctx) => {
    const message = ctx.message.text.toLowerCase();
    
    if (message === "привіт" || message === "hello" || message === "hi") {
        return ctx.reply("Привіт-привіт! 😊 Як я можу тобі допомогти?");
    }
    
    if (message === "help" || message === "допомога") {
        return ctx.reply("Здається, ти шукаєш допомогу. Спробуй використати команду /help.");
    }

    const randomResponses = [
        `Я отримав твоє повідомлення: ${ctx.message.text}`,
        `Цікаво! Ти написав: "${ctx.message.text}"`,
        `Записав у пам’ять: ${ctx.message.text} 📝`
    ];
    const response = randomResponses[Math.floor(Math.random() * randomResponses.length)];
    return ctx.reply(response);
});

console.log("Бот успішно запущений...");
bot.start();
