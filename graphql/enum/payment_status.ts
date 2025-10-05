import { enumType } from "nexus";

export const PaymentStatus = enumType({
  name: "PaymentStatus",
  members: ["PENDING", "SUCCESS", "FAILED"],
  description: "Status of the payment",
});