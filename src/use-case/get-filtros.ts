import type { cadastroAnimalRepository } from "../repositories/cadastro-animal-repository";

export class GetFiltrosUseCase {
    constructor(private cadastroAnimalRepository: cadastroAnimalRepository) {}

    async execute({}): Promise<{ racas: string[], estados: string[], cidades: string[], status: { id: number, descricao: string }[], porteAnimal: { id: number, porte: string }[] }> {
        const { racas, estados, cidades, status, porteAnimal } = await this.cadastroAnimalRepository.findFiltros()

        return {
            racas,
            estados,
            cidades,
            status,
            porteAnimal
        }
    }
}