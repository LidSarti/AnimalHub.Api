import type { Ong } from "../../prisma/generated/browser"
import type { ongRepository } from "../repositories/ong-repository"
import { ResourceNotFoundError } from "./erros/resource-not-found-error"

interface GetOngUseCaseResponse {
    ong: Ong
}

export class GetOngUseCase {
    constructor(private ongRepository: ongRepository) {}

    async execute(): Promise<GetOngUseCaseResponse> {
        const ong = await this.ongRepository.findFirst()

        if (!ong) {
            throw new ResourceNotFoundError()
        }

        return {
            ong,
        }
    }
}
