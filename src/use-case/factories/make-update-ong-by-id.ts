import { PrismaOngRepository } from "../../repositories/prisma/prisma-ong-repository"
import { UpdateOngByIdUseCase } from "../update-ong-by-id"

export function makeUpdateOngById() {
    const ongRepository = new PrismaOngRepository()
    return new UpdateOngByIdUseCase(ongRepository)
}
