import { expect, describe, it, beforeAll } from 'vitest'
import { InMemoryOngRepository } from '../repositories/in-memory/ong-in-memory'
import { GetOngUseCase } from './get-ong'
import { ResourceNotFoundError } from './erros/resource-not-found-error'

let ongRepository: InMemoryOngRepository
let sut: GetOngUseCase

describe('Buscar dados da ONG', () => {
  beforeAll(async () => {
    ongRepository = new InMemoryOngRepository()
    sut = new GetOngUseCase(ongRepository)
  })

  it('Deve retornar os dados da ONG quando existir', async () => {
    ongRepository.data.push({
      id: 1,
      nome_ong: 'ONG Teste',
      cidade: 'Limeira',
      estado: 'SP',
      telefone: '123456789',
      email: 'contato@ong.com',
      caminho_imagem_logo: '',
      facebook: '',
      instagram: '',
    })

    const { ong } = await sut.execute()

    expect(ong.id).toBe(1)
    expect(ong.nome_ong).toBe('ONG Teste')
  })

  it('Deve lançar erro quando não existir ONG cadastrada', async () => {
    ongRepository.data = []

    await expect(() => sut.execute()).rejects.toBeInstanceOf(ResourceNotFoundError)
  })
})
