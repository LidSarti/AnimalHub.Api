import type { FastifyReply, FastifyRequest } from "fastify"
import { makeCreateAnimal } from "../../use-case/factories/make-create-animal"
import z from "zod"

export async function createAnimal(request: FastifyRequest, reply: FastifyReply) {
    const createAnimalBodySchema = z.object({
        nome: z.string(),
        raca: z.string(),
        idade: z.coerce.number(),
        disponivel: z.coerce.number(),
        biografia: z.string().nullable().optional().transform(val => val ?? null),
        cidade: z.string(),
        estado: z.string(),
        tipo_animal: z.coerce.number(),
        porte_animal: z.coerce.number(),
    })

    const data = createAnimalBodySchema.parse(request.body)

    const createAnimalUseCase = makeCreateAnimal()
    const { cadastroAnimal } = await createAnimalUseCase.execute({ data })

    return reply.status(201).send(cadastroAnimal)
}
