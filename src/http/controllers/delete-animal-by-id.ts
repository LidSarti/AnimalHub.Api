import type { FastifyReply, FastifyRequest } from "fastify"
import { ResourceNotFoundError } from "../../use-case/erros/resource-not-found-error"
import { makeDeleteAnimalById } from "../../use-case/factories/make-delete-animal-by-id"
import z from "zod"

export async function deleteAnimalById(request: FastifyRequest, reply: FastifyReply) {
    const deleteAnimalByIdBodySchema = z.object({
        id: z.coerce.number(),
    })

    const { id } = deleteAnimalByIdBodySchema.parse(request.params)

    try {
        const deleteAnimalByIdUseCase = makeDeleteAnimalById()

        await deleteAnimalByIdUseCase.execute({ id })

        return reply.status(204).send()
    } catch (err) {
        if (err instanceof ResourceNotFoundError) {
            return reply.status(404).send({ message: err.message })
        }

        throw err
    }
}