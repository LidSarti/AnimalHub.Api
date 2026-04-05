import type { CadastroAnimal } from "../../../prisma/generated/browser"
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

    async findMany(tipoAnimal: number, porteAnimal: number, raca: string, estado: string, cidade: string, idade: number, status: number, pagina: number): Promise<any> {
        const pageSize = 12;
        const skip = (pagina - 1) * pageSize;
        const where: any = {};
        
        if(tipoAnimal > 0) where.tipo_animal = tipoAnimal;
        if(porteAnimal > 0) where.porte_animal = porteAnimal;

        if(status > 0) {
            where.status_id = status;
        } 

        if(raca) where.raca = raca;
        if(estado) where.estado = estado;
        if(cidade) where.cidade = cidade;
        if(idade) where.idade = idade;

        const animais = await prisma.cadastroAnimal.findMany({
            where: where,              
            include: { imagem: true },
            orderBy: { id: 'asc' },
            skip: skip,
            take: pageSize,
        })

        const total = await prisma.cadastroAnimal.count({ where })

        return {
            animais,
            total
        } 
    }

    async findFiltros(): Promise<{ racas: string[], estados: string[], cidades: string[], status: { id: number, descricao: string }[], porteAnimal: { id: number, porte: string }[] }> {
        const [racasRaw, estadosRaw, cidadesRaw, statusRaw, porteAnimalRaw] = await Promise.all([
            prisma.cadastroAnimal.findMany({
                select: { raca: true },
                distinct: ['raca'],
            }),
            prisma.cadastroAnimal.findMany({
                select: { estado: true },
                distinct: ['estado'],
            }),
            prisma.cadastroAnimal.findMany({
                select: { cidade: true },
                distinct: ['cidade'],
            }),
            prisma.status.findMany({
                select: { id: true, descricao: true },
            }),
            prisma.porte.findMany({
                select: { id: true, porte: true },
            })
        ]);

        return {
            racas: racasRaw.map(item => item.raca).filter(Boolean),
            estados: estadosRaw.map(item => item.estado).filter(Boolean),
            cidades: cidadesRaw.map(item => item.cidade).filter(Boolean),
            status: statusRaw.map(item => ({
            id: item.id,
            descricao: item.descricao
            })),
            porteAnimal: porteAnimalRaw.map(item => ({
                id: item.id,
                porte: item.porte
            })),
        };
    }
}