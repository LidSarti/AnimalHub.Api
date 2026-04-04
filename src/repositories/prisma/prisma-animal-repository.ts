import { prisma } from "../../lib/prisma"
import type { cadastroAnimalRepository, CreateAnimalData, UpdateAnimalData } from "../cadastro-animal-repository"

export class PrismaCadastroAnimalRepository implements cadastroAnimalRepository {
    async findById(id: number) {
        const animal = await prisma.cadastroAnimal.findUnique({
            where: {
                id,
            },
        })

        return animal
    }

    async deleteById(id: number): Promise<void> {
        await prisma.cadastroAnimal.delete({
            where: {
                id,
            },
        })
    }

    async updateById(id: number, data: UpdateAnimalData) {
        const animal = await prisma.cadastroAnimal.update({
            where: {
                id,
            },
            data: data as any,
        })

        return animal
    }

    async create(data: CreateAnimalData) {
        const animal = await prisma.cadastroAnimal.create({
            data: data as any,
        })

        return animal
    }
}