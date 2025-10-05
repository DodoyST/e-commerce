import { extendType, mutationType, objectType, queryType } from "nexus";
import { Category } from "./category";
import prisma from "@/lib/prisma";

export const Product = objectType({
  name: "Product",
  definition(t) {
    t.string("id", { description: "UUID of the product" });
    t.string("name", { description: "Name of the product" });
    t.string("description", { description: "Description of the product" });
    t.float("price", { description: "Price of the product" });
    t.int("stock", { description: "Stock of the product" });
    t.string("category_id", { description: "UUID of the category" });
    t.field("category", {
      type: Category,
      resolve: async (parent) => {
        if (!parent.category_id) return null;
        const c = await prisma.categories.findUnique({ where: { id: parent.category_id } });
        if (!c) return null;
        return {
          ...c,
          created_at: c.created_at ? c.created_at.toISOString() : null,
          updated_at: c.updated_at ? c.updated_at.toISOString() : null,
        };
      },
      description: "Category of the product",
    });
    t.string("created_at", { description: "Creation timestamp" });
    t.string("updated_at", { description: "Last update timestamp" });
  },
});

export const GetProducts = extendType({
  type: "Query",
  definition(t) {
    t.list.field("products", {
      type: Product,
      resolve: async () => {
        const rows = await prisma.products.findMany();
        return rows.map((r) => ({
          ...r,
          created_at: r.created_at ? r.created_at.toISOString() : null,
          updated_at: r.updated_at ? r.updated_at.toISOString() : null,
          price: r.price != null ? Number(r.price) : null,
        }));
      },
      description: "Retrieve a list of products",
    });
  }
});

export const GetProductById = extendType({
  type: "Query",
  definition(t) {
    t.field("productById", {
      type: Product,
      args: {
        id: "String",
      },
      resolve: async (_parent, args) => {
        if (!args.id) return null;
        const row = await prisma.products.findUnique({ where: { id: args.id } });
        if (!row) return null;
        return {
          ...row,
          created_at: row.created_at ? row.created_at.toISOString() : null,
          updated_at: row.updated_at ? row.updated_at.toISOString() : null,
          price: row.price != null ? Number(row.price) : null,
        };
      },
      description: "Retrieve a product by its ID",
    });
  },
});

export const GetProductsByCategory = extendType({
  type: "Query",
  definition(t) {
    t.list.field("productByCategory", {
      type: Product,
      args: {
        category_id: "String",
      },
      resolve: async (_parent, args) => {
        if (!args.category_id) return [];
        const rows = await prisma.products.findMany({ where: { category_id: args.category_id } });
        return rows.map((r) => ({
          ...r,
          created_at: r.created_at ? r.created_at.toISOString() : null,
          updated_at: r.updated_at ? r.updated_at.toISOString() : null,
          price: r.price != null ? Number(r.price) : null,
        }));
      },
      description: "Retrieve a product by category ID",
    });
  },
})

export const CreateProduct = extendType({
  type: "Mutation",
  definition(t) {
    t.field("createProduct", {
      type: Product,
      args: {
        name: "String",
        description: "String",
        price: "Float",
        stock: "Int",
        category_id: "String",
      },
      resolve: async (_parent, args) => {
        const created = await prisma.products.create({
          data: {
            name: args.name,
            description: args.description,
            price: args.price,
            stock: args.stock,
            category_id: args.category_id,
          }
        });
        return {
          ...created,
          created_at: created.created_at ? created.created_at.toISOString() : null,
          updated_at: created.updated_at ? created.updated_at.toISOString() : null,
          price: created.price != null ? Number(created.price) : null,
        };
      },
      description: "Create a new product"
    })
  },
})


export const UpdateProduct = extendType({
  type: "Mutation",
  definition(t) {
    t.field("updateProduct", {
      type: Product,
      args: {
        id: "String",
        name: "String",
        description: "String",
        price: "Float",
        stock: "Int",
        category_id: "String",
      },
      resolve: async (_parent, args) => {
        if (!args.id) return null;
        const { id, ...rest } = args as any;
        const updateData: any = { ...rest };
        const updated = await prisma.products.update({ where: { id }, data: updateData });
        return {
          ...updated,
          created_at: updated.created_at ? updated.created_at.toISOString() : null,
          updated_at: updated.updated_at ? updated.updated_at.toISOString() : null,
          price: updated.price != null ? Number(updated.price) : null,
        };
      },
      description: "Update existing product"
    })
  },
})

export const DeleteProductById = extendType({
  type: "Mutation",
  definition(t) {
    t.field("deleteProductById", {
      type: Product,
      args: {
        id: "String",
      },
      resolve: async (_parent, args) => {
        if (!args.id) return null;
        const deleted = await prisma.products.delete({ where: { id: args.id } });
        return {
          ...deleted,
          created_at: deleted.created_at ? deleted.created_at.toISOString() : null,
          updated_at: deleted.updated_at ? deleted.updated_at.toISOString() : null,
          price: deleted.price != null ? Number(deleted.price) : null,
        };
      },
      description: "Delete a product by ID",
    })
  },
})