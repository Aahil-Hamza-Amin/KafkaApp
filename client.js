import { Kafka } from "kafkajs";

const kafka = new Kafka({
  brokers: ["192.168.10.13:9092"],
  clientId: "kafka-app",
});

export default kafka;