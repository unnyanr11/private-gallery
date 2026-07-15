export const db = {
  // Mock implementations for brevity, represents local SQLite ops
  async markAsUploaded(id: string) {
    console.log(`Marked ${id} as uploaded`);
  },
  async incrementRetry(id: string) {
    console.log(`Incremented retry for ${id}`);
  },
  async getPendingUploads() {
    return [];
  }
};
