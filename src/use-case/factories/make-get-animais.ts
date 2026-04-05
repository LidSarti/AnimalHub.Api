import { PrismaCadastroAnimalRepository } from "../../repositories/prisma/prisma-animal-repository"
import { GetAnimaisUseCase } from "../get-animais"

export function makeGetAnimais() {
    const cadastroAnimalRepository = new PrismaCadastroAnimalRepository()
    const getAnimais = new GetAnimaisUseCase(cadastroAnimalRepository)

    return getAnimais
}