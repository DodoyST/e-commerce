import { objectType } from "nexus";
import { Order } from "./order";
import { Product } from "./product";
import prisma from "@/lib/prisma";

export const OrderDetail = objectType({
  name: "OrderDetails",
  definition(t) {
    t.string("id", { description: "UUID of the order detail" });
    t.string("order_id", { description: "UUID of the associated order" });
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
    t.string("product_id", { description: "UUID of the product" });
    t.field("product", {
      type: Product,
      resolve: async (parent) => {
        if (!parent.product_id) return null;
        const p = await prisma.products.findUnique({ where: { id: parent.product_id } });
        if (!p) return null;
        return {
          ...p,
          created_at: p.created_at ? p.created_at.toISOString() : null,
          updated_at: p.updated_at ? p.updated_at.toISOString() : null,
          price: p.price != null ? Number(p.price) : null,
        };
      },
      description: "Product associated with this order detail",
    });
    t.int("quantity", { description: "Quantity of the product in the order" });
    t.float("amount", { description: "Amount for this order detail" });
    t.string("created_at", { description: "Creation timestamp" });
    t.string("updated_at", { description: "Last update timestamp" });
  }
});