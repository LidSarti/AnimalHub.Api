import type { FastifyReply, FastifyRequest } from "fastify"
import { ResourceNotFoundError } from "../../use-case/erros/resource-not-found-error"
import { makeUpdateOngById } from "../../use-case/factories/make-update-ong-by-id"
import z from "zod"

export async function updateOngById(request: FastifyRequest, reply: FastifyReply) {
    const paramsSchema = z.object({
        id: z.coerce.number(),
    })

    const bodySchema = z.object({
        nome_ong: z.string().optional(),
        cidade: z.string().optional(),
        estado: z.string().optional(),
        telefone: z.string().optional(),
        email: z.string().email().optional(),
        caminho_imagem_logo: z.string().optional(),
        facebook: z.string().optional(),
        instagram: z.string().optional(),
    }).refine((data) => Object.keys(data).length > 0, {
        message: "At least one field is required to update",
    })

    const { id } = paramsSchema.parse(request.params)
    const body = request.body as Record<string, unknown>
    const payload = body?.ong && typeof body.ong === "object"
        ? body.ong as Record<string, unknown>
        : body

    const data = bodySchema.parse(payload)

    try {
        const updateOngByIdUseCase = makeUpdateOngById()
        const { ong } = await updateOngByIdUseCase.execute({ id, data })

        return reply.status(200).send(ong)
    } catch (err) {
        if (err instanceof ResourceNotFoundError) {
            return reply.status(404).send({ message: err.message })
        }

        throw err
    }
}
