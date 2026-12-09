import { sql } from "@payloadcms/db-postgres";
import { APIError, type CollectionBeforeDeleteHook } from "payload";

type Query = ReturnType<typeof sql>;

const referencingColumns = (table: string) => sql`
  select kcu.table_name, kcu.column_name
  from information_schema.referential_constraints rc
  join information_schema.key_column_usage kcu on kcu.constraint_name = rc.constraint_name and kcu.constraint_schema = rc.constraint_schema
  join information_schema.constraint_column_usage ccu on ccu.constraint_name = rc.unique_constraint_name and ccu.constraint_schema = rc.unique_constraint_schema
  where ccu.table_name = ${table} and kcu.table_name not like '\\_%' and kcu.table_name not like 'payload\\_%'`;

export const refuseDeletingWhileUsed = (table: string, message: string, alsoUsedIn?: (id: number | string) => Query): CollectionBeforeDeleteHook =>
  async ({ id, req }) => {
    const { drizzle } = req.payload.db;
    const { rows } = await drizzle.execute<{ table_name: string; column_name: string }>(referencingColumns(table));
    const queries = rows.map(({ table_name, column_name }) => sql`select 1 from ${sql.identifier(table_name)} where ${sql.identifier(column_name)} = ${id} limit 1`);
    if (alsoUsedIn) queries.push(alsoUsedIn(id));
    const used = await Promise.all(queries.map(async (query) => (await drizzle.execute(query)).rows.length > 0));
    if (used.includes(true)) throw new APIError(message, 400, undefined, true);
  };
