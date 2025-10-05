import prisma from "@/lib/prisma";
import { extendType, objectType } from "nexus";

export const Category = objectType({
  name: "Category",
  definition(t) {
    t.string("id", { description: "UUID of the category" });
    t.string("name", { description: "Name of the category" });
    t.string("created_at", { description: "Creation timestamp" });
    t.string("updated_at", { description: "Last update timestamp" });
  }
});

export const GetCategories = extendType({
  type: "Query",
  definition(t) {
    t.list.field("categories", {
      type: Category,
      resolve: async () => {
        const rows = await prisma.categories.findMany();
        return rows.map((r) => ({
          ...r,
          created_at: r.created_at ? r.created_at.toISOString() : null,
          updated_at: r.updated_at ? r.updated_at.toISOString() : null,
        }));
      },
      description: "Retreive a list of categories"
    })
  },
})


export const GetCategoryById = extendType({
  type: "Query",
  definition(t) {
    t.field("categoryById", {
      type: Category,
      args: {
        id: "String",
      },
      resolve: async (_parent, args) => {
        if (!args.id) return null;
        const row = await prisma.categories.findUnique({ where: { id: args.id } });
        if (!row) return null;
        return {
          ...row,
          created_at: row.created_at ? row.created_at.toISOString() : null,
          updated_at: row.updated_at ? row.updated_at.toISOString() : null,
        };
      },
      description: "Retrieve a category by its ID",
    });
  },
});