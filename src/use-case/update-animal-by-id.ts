import type { CadastroAnimal } from "../../prisma/generated/browser"
import type { cadastroAnimalRepository, UpdateAnimalData } from "../repositories/cadastro-animal-repository"
import { ResourceNotFoundError } from "./erros/resource-not-found-error"

interface UpdateAnimalByIdUseCaseRequest {
    id: number
    data: UpdateAnimalData
}

interface UpdateAnimalByIdUseCaseResponse {
    cadastroAnimal: CadastroAnimal
}

export class UpdateAnimalByIdUseCase {
    constructor(private cadastroAnimalRepository: cadastroAnimalRepository) {}

    async execute({ id, data }: UpdateAnimalByIdUseCaseRequest): Promise<UpdateAnimalByIdUseCaseResponse> {
        const cadastroAnimal = await this.cadastroAnimalRepository.findById(id)

        if (!cadastroAnimal) {
            throw new ResourceNotFoundError()
        }

        const updatedAnimal = await this.cadastroAnimalRepository.updateById(id, data)

        return {
            cadastroAnimal: updatedAnimal,
        }
    }
}
