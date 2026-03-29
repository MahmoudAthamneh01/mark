export interface QueueJob<TPayload = unknown> {
  name: string;
  payload: TPayload;
}

export interface QueueClient {
  enqueue<TPayload>(job: QueueJob<TPayload>): Promise<void>;
}

// Placeholder for BullMQ/Redis queue implementation.
export const queueClient: QueueClient = {
  async enqueue() {
    return;
  }
};
