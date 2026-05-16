import { prisma } from "../../lib/prisma"
import type { ongRepository, UpdateOngData } from "../ong-repository"

export class PrismaOngRepository implements ongRepository {
    async findFirst() {
        const ong = await prisma.ong.findFirst()
        return ong
    }

    async findById(id: number) {
        return prisma.ong.findUnique({
            where: {
                id,
            },
        })
    }

    async updateById(id: number, data: UpdateOngData) {
        return prisma.ong.update({
            where: {
                id,
            },
            data: data as any,
        })
    }
}
