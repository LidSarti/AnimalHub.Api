import type { FastifyInstance } from "fastify"
import { getAnimalById } from "./controllers/get-animal-by-id"
import { createAnimal } from "./controllers/create-animal"
import { deleteAnimalById } from "./controllers/delete-animal-by-id"
import { updateAnimalById } from "./controllers/update-animal-by-id"
import { getAnimais } from "./controllers/get-animais"
import { getFiltros } from "./controllers/get-filtros"
import { getOng } from "./controllers/get-ong"
import { updateOngById } from "./controllers/update-ong-by-id"

export async function appRoutes(app: FastifyInstance) {
    app.post('/cadastroAnimal', createAnimal)
    app.get('/cadastroAnimal/:id', getAnimalById)
    app.put('/cadastroAnimal/:id', updateAnimalById)
    app.delete('/cadastroAnimal/:id', deleteAnimalById)
    app.get('/cadastroAnimais', getAnimais)
    app.get('/cadastroAnimais/filtros', getFiltros)
    app.get('/ong', getOng)
    app.put('/ong/:id', updateOngById)
}