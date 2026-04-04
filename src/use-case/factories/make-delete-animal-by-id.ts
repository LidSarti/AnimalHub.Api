import { PrismaCadastroAnimalRepository } from "../../repositories/prisma/prisma-animal-repository"
import { DeleteAnimalByIdUseCase } from "../delete-animal-by-id"

export function makeDeleteAnimalById() {
    const cadastroAnimalRepository = new PrismaCadastroAnimalRepository()
    const deleteAnimalById = new DeleteAnimalByIdUseCase(cadastroAnimalRepository)

    return deleteAnimalById
}