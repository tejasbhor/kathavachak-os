import { uuid } from "drizzle-orm/pg-core";

export const idColumn = {
  id: uuid("id").primaryKey().defaultRandom(),
};
