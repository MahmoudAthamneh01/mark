export interface XMessage {
  userId: string;
  text: string;
}

export async function sendXdm(_message: XMessage): Promise<void> {
  // Placeholder for official X API integration.
}
