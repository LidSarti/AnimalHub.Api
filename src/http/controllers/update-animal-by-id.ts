import type { FastifyReply, FastifyRequest } from "fastify"
import { ResourceNotFoundError } from "../../use-case/erros/resource-not-found-error"
import { makeUpdateAnimalById } from "../../use-case/factories/make-update-animal-by-id"
import z from "zod"

export async function updateAnimalById(request: FastifyRequest, reply: FastifyReply) {
    const updateAnimalByIdParamsSchema = z.object({
        id: z.coerce.number(),
    })

    const updateAnimalByIdBodySchema = z.object({
        nome: z.string().optional(),
        raca: z.string().optional(),
        idade: z.coerce.number().optional(),
        disponivel: z.coerce.number().optional(),
        biografia: z.string().nullable().optional(),
        cidade: z.string().optional(),
        estado: z.string().optional(),
        tipo_animal: z.coerce.number().optional(),
        porte_animal: z.coerce.number().optional(),
    }).refine((data) => Object.keys(data).length > 0, {
        message: "At least one field is required to update",
    })

    const { id } = updateAnimalByIdParamsSchema.parse(request.params)
    const body = request.body as Record<string, unknown>
    const payload = body?.cadastroAnimal && typeof body.cadastroAnimal === 'object'
        ? body.cadastroAnimal as Record<string, unknown>
        : body

    const data = updateAnimalByIdBodySchema.parse(payload)

    try {
        const updateAnimalByIdUseCase = makeUpdateAnimalById()
        const { cadastroAnimal } = await updateAnimalByIdUseCase.execute({ id, data })

        return reply.status(200).send(cadastroAnimal)
    } catch (err) {
        if (err instanceof ResourceNotFoundError) {
            return reply.status(404).send({ message: err.message })
        }

        throw err
    }
}
