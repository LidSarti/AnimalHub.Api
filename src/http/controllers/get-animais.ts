import type { FastifyReply, FastifyRequest } from "fastify"
import z from "zod"
import { makeGetAnimais } from "../../use-case/factories/make-get-animais"

export async function getAnimais(request: FastifyRequest, reply: FastifyReply) {
    const getAnimaisQuerySchema = z.object({
        tipoAnimal: z.coerce.number().default(0), 
        porteAnimal: z.coerce.number().default(0), 
        raca: z.string().optional().default(""), 
        estado: z.string().optional().default(""), 
        cidade: z.string().optional().default(""), 
        idade: z.coerce.number().default(0), 
        status: z.coerce.number().default(0), 
        pagina: z.coerce.number().min(1).default(1), 
    })
    
    const query = getAnimaisQuerySchema.parse(request.query)

    try {
        const getAnimaisUseCase = makeGetAnimais()
        const { animais, total } = await getAnimaisUseCase.execute({
            tipoAnimal: query.tipoAnimal,
            porteAnimal: query.porteAnimal,
            raca: query.raca,
            estado: query.estado,
            cidade: query.cidade,
            idade: query.idade,
            status: query.status,
            pagina: query.pagina,
        })

        return reply.status(200).send({
            animais,
            total
        })
    } catch(err) {
        throw err
    }
}