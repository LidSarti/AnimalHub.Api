import type { Ong } from "../../prisma/generated/browser";

export interface UpdateOngData {
    nome_ong?: string | undefined
    cidade?: string | undefined
    estado?: string | undefined
    telefone?: string | undefined
    email?: string | undefined
    caminho_imagem_logo?: string | undefined
    facebook?: string | undefined
    instagram?: string | undefined
}

export interface ongRepository {
    findFirst(): Promise<Ong | null>
    findById(id: number): Promise<Ong | null>
    updateById(id: number, data: UpdateOngData): Promise<Ong>
}
