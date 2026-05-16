import type { ongRepository, UpdateOngData } from "../ong-repository"
import type { Ong } from "../../../prisma/generated/browser"

export class InMemoryOngRepository implements ongRepository {
    public data: Ong[] = []

    async findFirst() {
        return this.data[0] ?? null
    }

    async findById(id: number) {
        return this.data.find((ong) => ong.id === id) ?? null
    }

    async updateById(id: number, data: UpdateOngData) {
        const existing = await this.findById(id)

        if (!existing) {
            throw new Error("Ong not found")
        }

        const updatedOng = {
            ...existing,
            ...data,
        }

        const index = this.data.findIndex((ong) => ong.id === id)
        this.data[index] = updatedOng as Ong

        return updatedOng as Ong
    }
}
