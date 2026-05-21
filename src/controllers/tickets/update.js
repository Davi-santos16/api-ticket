export function update({ request, response, database }) {
  const { id } = request.params;
  const { equipment, descripton } = request.body;

  database.update("tickets", id, {
    equipment,
    descripton,
    updated_at: new Date()
  });

  return response.writeHead(204).end();
}
