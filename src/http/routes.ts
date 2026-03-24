import type { FastifyInstance } from "fastify"
import { getAnimalById } from "./controllers/get-animal-by-id"

export async function appRoutes(app: FastifyInstance) {
    app.get('/cadastroAnimal/:id', getAnimalById)
}