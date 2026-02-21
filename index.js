const TelegramBot = require("node-telegram-bot-api");

const token = process.env.BOT_TOKEN;
const adminId = process.env.ADMIN_ID;

const bot = new TelegramBot(token, { polling: true });

const menu = {
  reply_markup: {
    keyboard: [
      ["Technical Problem", "Payment Problem"],
      ["Login Problem", "General Support"]
    ],
    resize_keyboard: true
  }
};

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "Welcome to Easy Earn Zone Support", menu);
});

function getResponse(text) {
  const msg = text.toLowerCase();

  // Technical Problems
  if (msg.includes("error") || msg.includes("bug") || msg.includes("not working")) {
    return `Technical Solution:
1. Check your internet connection.
2. Clear browser cache.
3. Restart the app.
4. Update browser.
5. Try another device.`;
  }

  // Payment Problems
  if (msg.includes("withdraw") || msg.includes("payment") || msg.includes("money")) {
    return `Payment Solution:
1. Make sure minimum withdraw requirement is completed.
2. Check referral condition.
3. Withdraw may take 24-48 hours.
4. Verify payment method details.`;
  }

  // Login Problems
  if (msg.includes("login") || msg.includes("password") || msg.includes("account")) {
    return `Login Solution:
1. Check correct email and password.
2. Reset password.
3. Clear browser cache.
4. Try incognito mode.
5. Make sure account is not blocked.`;
  }

  return `General Solution:
Please describe your issue clearly.
Our support team will review your message.`;
}

bot.on("message", (msg) => {
  if (!msg.text) return;
  if (msg.text.startsWith("/")) return;

  const chatId = msg.chat.id;

  if (msg.text === "Technical Problem") {
    bot.sendMessage(chatId, "Describe your technical issue.");
    return;
  }

  if (msg.text === "Payment Problem") {
    bot.sendMessage(chatId, "Describe your payment issue.");
    return;
  }

  if (msg.text === "Login Problem") {
    bot.sendMessage(chatId, "Describe your login issue.");
    return;
  }

  const reply = getResponse(msg.text);
  bot.sendMessage(chatId, reply);

  // Send to admin
  if (adminId) {
    bot.sendMessage(adminId,
      `New Support Message:
User: ${msg.from.username || msg.from.first_name}
Message: ${msg.text}`
    );
  }
});