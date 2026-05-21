

export function updateState({request, response, database }){
  const {id} = request.params
  const { solution } = request.body

  console.log()

  database.update("tickets", id, { status: "closed", solution})

  return response.end()
}