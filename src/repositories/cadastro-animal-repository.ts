import type { CadastroAnimal } from "../../prisma/generated/browser";

export interface CreateAnimalData {
    nome: string
    raca: string
    idade: number
    disponivel: number
    biografia?: string | null
    cidade: string
    estado: string
    tipo_animal: number
    porte_animal: number
}

export interface UpdateAnimalData {
    nome?: string | undefined
    raca?: string | undefined
    idade?: number | undefined
    disponivel?: number | undefined
    biografia?: string | null | undefined
    cidade?: string | undefined
    estado?: string | undefined
    tipo_animal?: number | undefined
    porte_animal?: number | undefined
}

export interface cadastroAnimalRepository {
    findById(id: number): Promise<CadastroAnimal | null>
    deleteById(id: number): Promise<void>
    updateById(id: number, data: UpdateAnimalData): Promise<CadastroAnimal>
    create(data: CreateAnimalData): Promise<CadastroAnimal>
    findMany(tipoAnimal: number, porteAnimal: number, raca: string, estado: string, cidade: string, idade: number, status: number, pagina: number) : Promise<any>
    findFiltros() : Promise<{ racas: string[], estados: string[], cidades: string[], status: { id: number, descricao: string }[], porteAnimal: { id: number, porte: string }[] }>
}
