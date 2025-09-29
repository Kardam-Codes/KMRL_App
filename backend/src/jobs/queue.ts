// Simple queue placeholder - later can use BullMQ or Agenda
export const jobQueue = {
  add: (jobName: string, payload: any) => {
    console.log(`📌 Job queued: ${jobName}`, payload);
  },
};
