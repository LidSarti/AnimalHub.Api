import type { CadastroAnimal } from "../../prisma/generated/browser"
import type { cadastroAnimalRepository } from "../repositories/cadastro-animal-repository";
import { ResourceNotFoundError } from "./erros/resource-not-found-error";

interface GetAnimalByIdUseCaseRequest {
    id: number
}

interface GetAnimalByIdUseCaseResponse {
    cadastroAnimal: CadastroAnimal
}

export class GetAnimalByIdUseCase {
    constructor(private cadastroAnimalRepository: cadastroAnimalRepository) {}

    async execute({id}: GetAnimalByIdUseCaseRequest): Promise<GetAnimalByIdUseCaseResponse> {
        const cadastroAnimal = await this.cadastroAnimalRepository.findById(id)

        if(!cadastroAnimal) {
            throw new ResourceNotFoundError()
        }

        return {
            cadastroAnimal,
        }
    }
}