import type { cadastroAnimalRepository } from "../cadastro-animal-repository";
import type { CadastroAnimal } from "../../../prisma/generated/browser";
import { number } from "zod";

export class InMemoryCadastroAnimal implements cadastroAnimalRepository {
    public data: CadastroAnimal[] = []

    async findById(id: number) {
        const animal = this.data.find(item => item.id === id)
        
        if(!animal) {
            return null
        }

        return animal
    }
    
    async create(nome: string) {
        const ultimoIndex = this.data.findLastIndex(a => a.id)
        const id = ultimoIndex === -1 ? 1 : ultimoIndex + 2

        const animal = {
          id: id,
          nome: nome,
          raca: "SRD",
          idade: 10,
          disponivel: 1,
          biografia: "Totó é um bom garoto",
          cidade: "Limeira",
          estado: "SP",
          tipo_animal: 1,
          porte_animal: 1
        }

        this.data.push(animal)
        return animal
    }
}