export const socket = {
  connect: (roomId: string) => {
    console.log(`[Socket] Connecting to secure room: ${roomId}`);
    return {
      onMessage: (callback: (msg: any) => void) => {
        // Mock socket listener
      },
      emitMessage: (msg: any) => {
        // Mock emitter
      },
      disconnect: () => {
        console.log(`[Socket] Safely disconnected from secure room ${roomId}`);
      }
    };
  }
};
