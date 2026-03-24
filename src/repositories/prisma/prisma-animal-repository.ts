import { prisma } from "../../lib/prisma"
import type { cadastroAnimalRepository } from "../cadastro-animal-repository"

export class PrismaCadastroAnimalRepository implements cadastroAnimalRepository{
    async findById(id: number) {
        const animal = await prisma.cadastroAnimal.findUnique({
            where: {
                id,
            },
        })

        return animal
    }
}