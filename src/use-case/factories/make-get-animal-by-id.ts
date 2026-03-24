import { PrismaCadastroAnimalRepository } from "../../repositories/prisma/prisma-animal-repository"
import { GetAnimalByIdUseCase } from "../get-animal-by-id"

export function makeGetAnimalById() {
    const cadastroAnimalRepository = new PrismaCadastroAnimalRepository()
    const getAnimalById = new GetAnimalByIdUseCase(cadastroAnimalRepository)

    return getAnimalById
}