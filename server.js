const express = require("express");
const whatsappQueue = require("./queue");

const app = express();

app.use(express.json());

app.post("/schedule-message", async (req, res) => {
  try {
    const { phone, message, delayInMinutes } = req.body;

    await whatsappQueue.add(
      "sendWhatsappMessage",
      {
        phone,
        message,
      },
      {
        delay: delayInMinutes * 60 * 1000,
        removeOnComplete: true,
      }
    );

    res.json({
      success: true,
      message: "WhatsApp message scheduled successfully",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});