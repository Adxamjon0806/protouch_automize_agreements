import dotenv from "dotenv";
import fs from "fs";
import bot from "./botInstance.js";

dotenv.config();

const chatId = process.env.GROUP_CHAT_ID;

async function sendDocumentsToGroup(filePath, telegramUser) {
  try {
    // Проверим наличие файла
    if (!fs.existsSync(filePath)) {
      console.error("❌ File does not exist:", filePath);
      return;
    }

    const fileStream = fs.createReadStream(filePath);

    const sentMessage = await bot.sendDocument(chatId, fileStream, {
      caption: `${telegramUser}`,
    });

    console.log("✅ Document successfully sent:", sentMessage.message_id);
  } catch (e) {
    console.error("Failed to send Document to Group", e);
  }
}

export { sendDocumentsToGroup };
