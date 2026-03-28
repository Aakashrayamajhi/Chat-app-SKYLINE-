import  kafka  from "./kafka.config.js";

import { Partitioners } from "kafkajs";

const producer = kafka.producer({
  createPartitioner: Partitioners.LegacyPartitioner,
});

export const connectProducer = async () => {
  await producer.connect();
  console.log("Producer connected");
};

export const sendMessageToKafka = async (data) => {
  await producer.send({
    topic: "chat-messages",
    messages: [
      {
        key: data.to,
        value: JSON.stringify(data),
      },
    ],
  });
};
