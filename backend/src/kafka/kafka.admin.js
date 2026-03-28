import  kafka  from "./kafka.config.js";

export const createTopics = async () => {
  const admin = kafka.admin();
  await admin.connect();

  await admin.createTopics({
    topics: [
      {
        topic: "chat-messages",
        numPartitions: 3,
        replicationFactor: 1,
      },
    ],
  });

  console.log(" Topic ready");
  await admin.disconnect();
};