import type { FastifyReply, FastifyRequest } from "fastify"
import { makeGetFiltros } from "../../use-case/factories/make-get-filtros"

export async function getFiltros(request: FastifyRequest, reply: FastifyReply) {
    try {
        const getFiltrosUseCase = makeGetFiltros()

        const { racas, estados, cidades, status, porteAnimal } = await getFiltrosUseCase.execute({})

        return reply.status(200).send({
            racas,
            estados,
            cidades,
            status, 
            porteAnimal
        })
    } catch(err) {
        throw err
    }
}