import { objectType } from "nexus";
import { Order } from "./order";
import prisma from "@/lib/prisma";
import { PaymentStatus } from "../enum/payment_status";

export const Payment = objectType({
  name: "Payment",
  definition(t) {
    t.string("id", { description: "UUID of the payment" });
    t.field("status", { type: PaymentStatus, description: "Status of the payment" });
    t.float("amount", { description: "Amount paid" });
    t.string("order_id", { description: "UUID of the order" });
    t.field("order", {
      type: Order,
      resolve: async (parent) => {
        if (!parent.order_id) return null;
        const o = await prisma.orders.findUnique({ where: { id: parent.order_id } });
        if (!o) return null;
        return {
          ...o,
          created_at: o.created_at ? o.created_at.toISOString() : null,
          updated_at: o.updated_at ? o.updated_at.toISOString() : null,
          total_amount: o.total_amount != null ? Number(o.total_amount) : null,
        };
      },
      description: "Associated order",
    });
    t.string("created_at", { description: "Creation timestamp" });
    t.string("updated_at", { description: "Last update timestamp" });
  }
});