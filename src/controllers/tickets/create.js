

import { randomUUID } from "node:crypto";
export function create({ request, response, database}) {

  const date = new Date()



  const { equipment, description, user_name } = request.body;

  const ticket = {
    id: randomUUID(),
    equipment,
    description,
    user_name,
    status: "open",
    created_at: date,
    updated_at: date,
  }

  database.insert("tickets", ticket)

  return response.writeHead(201).end(JSON.stringify(ticket));
}
