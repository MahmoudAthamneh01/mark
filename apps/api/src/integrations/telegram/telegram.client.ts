export interface TelegramMessage {
  chatId: string;
  text: string;
}

export async function sendTelegramMessage(_message: TelegramMessage): Promise<void> {
  // Placeholder for Telegram Bot API integration.
}
