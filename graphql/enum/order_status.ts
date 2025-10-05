import { enumType } from "nexus";

export const OrderStatus = enumType({
  name: "OrderStatus",
  members: ["PENDING", "PAID", "SHIPPED", "COMPLETED", "CANCELLED"],
  description: "Status of the order",
});