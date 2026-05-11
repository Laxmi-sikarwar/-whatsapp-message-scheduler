const { Worker } = require("bullmq");
const IORedis = require("ioredis");
const whatsappClient = require("./whatsapp");

const connection = new IORedis({
  maxRetriesPerRequest: null,
});

const worker = new Worker(
  "whatsappQueue",
  async (job) => {
    const { phone, message } = job.data;

    const chatId = `${phone}@c.us`;

    console.log(`📤 Sending message to ${phone}`);

    await whatsappClient.sendMessage(chatId, message);

    console.log("✅ Message Sent");
  },
  { connection }
);

worker.on("completed", (job) => {
  console.log(`✅ Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.log("❌ Job Failed:", err.message);
});