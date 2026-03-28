import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "chatapp",
  brokers: ["localhost:9092"]
});

export default kafka;