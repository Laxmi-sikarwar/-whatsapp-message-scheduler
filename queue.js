const { Queue } = require("bullmq");
const IORedis = require("ioredis");

const connection = new IORedis({
  maxRetriesPerRequest: null,
});

const whatsappQueue = new Queue("whatsappQueue", {
  connection,
});

module.exports = whatsappQueue;