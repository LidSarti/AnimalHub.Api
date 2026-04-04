import type { CadastroAnimal } from "../../prisma/generated/browser"
import type { cadastroAnimalRepository, CreateAnimalData } from "../repositories/cadastro-animal-repository"

interface CreateAnimalUseCaseRequest {
    data: CreateAnimalData
}

interface CreateAnimalUseCaseResponse {
    cadastroAnimal: CadastroAnimal
}

export class CreateAnimalUseCase {
    constructor(private cadastroAnimalRepository: cadastroAnimalRepository) {}

    async execute({ data }: CreateAnimalUseCaseRequest): Promise<CreateAnimalUseCaseResponse> {
        const cadastroAnimal = await this.cadastroAnimalRepository.create(data)

        return {
            cadastroAnimal,
        }
    }
}
