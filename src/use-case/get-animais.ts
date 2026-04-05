import type { CadastroAnimal } from "../../prisma/generated/browser"
import type { cadastroAnimalRepository } from "../repositories/cadastro-animal-repository";

interface GetAnimaisUseCaseRequest {
    tipoAnimal: number, 
    porteAnimal: number, 
    raca: string, 
    estado: string, 
    cidade: string, 
    idade: number, 
    status: number, 
    pagina: number, 
}

interface GetAnimaisUseCaseResponse {
    animais: CadastroAnimal[]
    total: number
}

export class GetAnimaisUseCase {
    constructor(private cadastroAnimalRepository: cadastroAnimalRepository) {}

    async execute({tipoAnimal, porteAnimal, raca, estado, cidade, idade, status, pagina}: GetAnimaisUseCaseRequest): Promise<GetAnimaisUseCaseResponse> {
        const { animais, total } = await this.cadastroAnimalRepository.findMany(tipoAnimal, porteAnimal, raca, estado, cidade, idade, status, pagina)

        return {
            animais,
            total
        }
    }
}