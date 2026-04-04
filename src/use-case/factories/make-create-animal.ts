import { PrismaCadastroAnimalRepository } from "../../repositories/prisma/prisma-animal-repository"
import { CreateAnimalUseCase } from "../create-animal"

export function makeCreateAnimal() {
    const cadastroAnimalRepository = new PrismaCadastroAnimalRepository()
    const createAnimalUseCase = new CreateAnimalUseCase(cadastroAnimalRepository)

    return createAnimalUseCase
}
