import { PrismaOngRepository } from "../../repositories/prisma/prisma-ong-repository"
import { GetOngUseCase } from "../get-ong"

export function makeGetOng() {
    const ongRepository = new PrismaOngRepository()
    const getOngUseCase = new GetOngUseCase(ongRepository)

    return getOngUseCase
}
