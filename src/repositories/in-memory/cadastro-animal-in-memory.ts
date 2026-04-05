import type { cadastroAnimalRepository, CreateAnimalData, UpdateAnimalData } from "../cadastro-animal-repository";
import type { CadastroAnimal, Imagem, Porte } from "../../../prisma/generated/browser";
import type { Status } from "../../../prisma/generated/client";

export class InMemoryCadastroAnimal implements cadastroAnimalRepository {
    public data: CadastroAnimal[] = []
    public statusItems: Status[] = []
    public porteItems: Porte[] = []
    public imagesItems: Imagem[] = []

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
    
    async create(data: CadastroAnimal) {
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
          status_id: 2
        }

        this.data.push(animal)
        return animal
    }
    
    async findMany(tipoAnimal: number, porteAnimal: number, raca: string, estado: string, cidade: string, idade: number, status: number, pagina: number): Promise<{ animais: any[], total: number }> {
        const pageSize = 12;
        const skip = (pagina - 1) * pageSize;

        const filteredItems = this.data.filter(item => {
            if (tipoAnimal > 0 && item.tipo_animal !== tipoAnimal) return false;
            if (porteAnimal > 0 && item.porte_animal !== porteAnimal) return false;
            if (status > 0 && item.status_id !== status) return false;
            
            if (raca && item.raca !== raca) return false;
            if (estado && item.estado !== estado) return false;
            if (cidade && item.cidade !== cidade) return false;
            if (idade && item.idade !== idade) return false;

            return true;
        });

        const sortedItems = filteredItems.sort((a, b) => a.id - b.id);

        const paginatedItems = sortedItems.slice(skip, skip + pageSize);

        const animais = paginatedItems.map(item => {
            return {
                ...item,
                imagem: this.imagesItems ? this.imagesItems.filter(img => img.animal_id === item.id) : item.id
            };
        });

        return {
            animais,
            total: filteredItems.length
        };
    }

    async findFiltros(): Promise<{ racas: string[], estados: string[], cidades: string[], status: { id: number, descricao: string }[], porteAnimal: { id: number, porte: string }[] }> {
        const racas = [...new Set(this.data.map(item => item.raca))].filter((r): r is string => !!r);
        const estados = [...new Set(this.data.map(item => item.estado))].filter((e): e is string => !!e);
        const cidades = [...new Set(this.data.map(item => item.cidade))].filter((c): c is string => !!c);

        const status = this.statusItems.map(item => ({
            id: item.id,
            descricao: item.descricao
        }));

        const porteAnimal = this.porteItems.map(item => ({
            id: item.id,
            porte: item.porte
        }));

        return {
            racas,
            estados,
            cidades,
            status,
            porteAnimal
        };
    }
}