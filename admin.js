import kafka from "./client.js";

async function init() {
  const admin = kafka.admin();
  console.log("Addmin Connecting...");

  await admin.connect();
  console.log("Admin Connection Success...");

  await admin.createTopics({
    topics: [
      {
        topic: "rider-updates",
        numPartitions: 2,
      },
    ],
  });
  console.log("Topic Created Success [rider-updates]");

  console.log("Disconnecting Admin...");
  await admin.disconnect();
}

init();
