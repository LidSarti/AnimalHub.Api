import type { cadastroAnimalRepository, CreateAnimalData, UpdateAnimalData } from "../cadastro-animal-repository";
import type { CadastroAnimal } from "../../../prisma/generated/browser";

export class InMemoryCadastroAnimal implements cadastroAnimalRepository {
    public data: CadastroAnimal[] = []

    async findById(id: number) {
        const animal = this.data.find(item => item.id === id)
        
        if(!animal) {
            return null
        }

        return animal
    }

    async deleteById(id: number): Promise<void> {
        const index = this.data.findIndex(item => item.id === id)
        if (index !== -1) {
            this.data.splice(index, 1)
        }
    }

    async updateById(id: number, data: UpdateAnimalData) {
        const index = this.data.findIndex(item => item.id === id)

        if (index === -1) {
            throw new Error('Animal não encontrado')
        }

        const existing = this.data[index]
        const updatedAnimal = {
            ...existing,
            ...data,
        } as CadastroAnimal

        this.data[index] = updatedAnimal

        return updatedAnimal
    }
    
    async create(data: CreateAnimalData) {
        const ultimoIndex = this.data.findLastIndex(a => a.id)
        const id = ultimoIndex === -1 ? 1 : ultimoIndex + 2

        const animal: CadastroAnimal = {
          id,
          nome: data.nome,
          raca: data.raca,
          idade: data.idade,
          disponivel: data.disponivel,
          biografia: data.biografia ?? null,
          cidade: data.cidade,
          estado: data.estado,
          tipo_animal: data.tipo_animal,
          porte_animal: data.porte_animal,
        }

        this.data.push(animal)
        return animal
    }
}