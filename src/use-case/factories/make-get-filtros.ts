import { PrismaCadastroAnimalRepository } from "../../repositories/prisma/prisma-animal-repository"
import { GetFiltrosUseCase } from "../get-filtros"

export function makeGetFiltros() {
    const cadastroAnimalRepository = new PrismaCadastroAnimalRepository()
    const getFiltros = new GetFiltrosUseCase(cadastroAnimalRepository)

    return getFiltros
}