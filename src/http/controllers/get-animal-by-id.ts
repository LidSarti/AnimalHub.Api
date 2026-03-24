import type { FastifyReply, FastifyRequest } from "fastify"
import { ResourceNotFoundError } from "../../use-case/erros/resource-not-found-error"
import { makeGetAnimalById } from "../../use-case/factories/make-get-animal-by-id"
import z, { number } from "zod"

export async function getAnimalById(request: FastifyRequest, reply: FastifyReply) {
    const getAnimalByIdBodySchema = z.object({
        id : z.coerce.number(),
    })
    
    const { id } = getAnimalByIdBodySchema.parse(request.params)
    console.log(request.params)

    try {
        const getAnimalByIdUseCase = makeGetAnimalById()
        
        const animal = await getAnimalByIdUseCase.execute({
            id
        })

        return reply.status(200).send(animal)
    } catch(err) {

        if(err instanceof ResourceNotFoundError) {
            return reply.status(404).send({ message: err.message })
        }

        throw err
    }
}