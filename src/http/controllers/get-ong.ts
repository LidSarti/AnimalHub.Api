import type { FastifyReply, FastifyRequest } from "fastify"
import { ResourceNotFoundError } from "../../use-case/erros/resource-not-found-error"
import { makeGetOng } from "../../use-case/factories/make-get-ong"

export async function getOng(request: FastifyRequest, reply: FastifyReply) {
    try {
        const getOngUseCase = makeGetOng()
        const { ong } = await getOngUseCase.execute()

        return reply.status(200).send(ong)
    } catch (err) {
        if (err instanceof ResourceNotFoundError) {
            return reply.status(404).send({ message: err.message })
        }

        throw err
    }
}
