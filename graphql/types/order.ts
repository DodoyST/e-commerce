import { objectType } from "nexus";
import { User } from "./user";
import prisma from "@/lib/prisma";
import { OrderStatus } from "../enum/order_status";

export const Order = objectType({
  name: "Order",
  definition(t) {
    t.string("id", { description: "UUID of the order" });
    t.field("status", { type: OrderStatus, description: "Status of the order" });
    t.float("total_amount", { description: "Total amount of the order" });
    t.string("user_id", { description: "UUID of the user who made the order" });
    t.field("user", {
      type: User,
      resolve: async (parent) => {
        if (!parent.user_id) return null;
        const u = await prisma.users.findUnique({ where: { id: parent.user_id } });
        if (!u) return null;
        return {
          ...u,
          created_at: u.created_at ? u.created_at.toISOString() : null,
          updated_at: u.updated_at ? u.updated_at.toISOString() : null,
        };
      },
      description: "User who made the order",
    });
    t.string("created_at", { description: "Creation timestamp" });
    t.string("updated_at", { description: "Last update timestamp" });
  }
});