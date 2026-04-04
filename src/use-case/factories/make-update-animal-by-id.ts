import { PrismaCadastroAnimalRepository } from "../../repositories/prisma/prisma-animal-repository"
import { UpdateAnimalByIdUseCase } from "../update-animal-by-id"

export function makeUpdateAnimalById() {
    const cadastroAnimalRepository = new PrismaCadastroAnimalRepository()
    const updateAnimalById = new UpdateAnimalByIdUseCase(cadastroAnimalRepository)

    return updateAnimalById
}
