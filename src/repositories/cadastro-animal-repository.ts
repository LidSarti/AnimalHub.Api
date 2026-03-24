import type { CadastroAnimal } from "../../prisma/generated/browser";

export interface cadastroAnimalRepository {
    findById(id: number): Promise<CadastroAnimal | null>
}
