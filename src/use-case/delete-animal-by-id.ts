import type { cadastroAnimalRepository } from "../repositories/cadastro-animal-repository";
import { ResourceNotFoundError } from "./erros/resource-not-found-error";

interface DeleteAnimalByIdUseCaseRequest {
    id: number
}

interface DeleteAnimalByIdUseCaseResponse {
    // No response needed for delete
}

export class DeleteAnimalByIdUseCase {
    constructor(private cadastroAnimalRepository: cadastroAnimalRepository) {}

    async execute({id}: DeleteAnimalByIdUseCaseRequest): Promise<void> {
        const cadastroAnimal = await this.cadastroAnimalRepository.findById(id)

        if(!cadastroAnimal) {
            throw new ResourceNotFoundError()
        }

        await this.cadastroAnimalRepository.deleteById(id)
    }
}
