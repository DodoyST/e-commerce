import { objectType } from "nexus";

export const User = objectType({
  name: "User",
  definition(t) {
    t.string("id", { description: "UUID of the user" });
    t.string("name", { description: "Name of the user" });
    t.string("email", { description: "Email of the user" });
    t.string("phone_number", { description: "Role of the user" });
    t.string("address", { description: "Address of the user" });
    t.string("created_at", { description: "Creation timestamp" });
    t.string("updated_at", { description: "Last update timestamp" });
  }
});
