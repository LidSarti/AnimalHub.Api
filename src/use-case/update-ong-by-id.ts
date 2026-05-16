import type { Ong } from "../../prisma/generated/browser"
import type { ongRepository, UpdateOngData } from "../repositories/ong-repository"
import { ResourceNotFoundError } from "./erros/resource-not-found-error"

interface UpdateOngByIdUseCaseRequest {
    id: number
    data: UpdateOngData
}

interface UpdateOngByIdUseCaseResponse {
    ong: Ong
}

export class UpdateOngByIdUseCase {
    constructor(private ongRepository: ongRepository) {}

    async execute({ id, data }: UpdateOngByIdUseCaseRequest): Promise<UpdateOngByIdUseCaseResponse> {
        const existing = await this.ongRepository.findById(id)

        if (!existing) {
            throw new ResourceNotFoundError()
        }

        const ong = await this.ongRepository.updateById(id, data)

        return { ong }
    }
}
