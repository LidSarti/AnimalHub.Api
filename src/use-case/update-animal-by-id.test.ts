import { expect, describe, it, beforeAll } from 'vitest'
import { InMemoryCadastroAnimal } from '../repositories/in-memory/cadastro-animal-in-memory'
import { UpdateAnimalByIdUseCase } from './update-animal-by-id'
import { ResourceNotFoundError } from './erros/resource-not-found-error'

let cadastroAnimalRepository: InMemoryCadastroAnimal
let sut: UpdateAnimalByIdUseCase

describe('Atualizar animal pelo ID', () => {
  beforeAll(async () => {
    cadastroAnimalRepository = new InMemoryCadastroAnimal()
    sut = new UpdateAnimalByIdUseCase(cadastroAnimalRepository)
  })

  it('Deve atualizar o nome e a cidade do animal', async () => {
    const criarCadastroAnimal = await cadastroAnimalRepository.create({
      nome: 'Totó',
      raca: 'SRD',
      idade: 10,
      disponivel: 1,
      biografia: null,
      cidade: 'Limeira',
      estado: 'SP',
      tipo_animal: 1,
      porte_animal: 1,
    })

    const { cadastroAnimal } = await sut.execute({
      id: criarCadastroAnimal.id,
      data: {
        nome: 'Totó Atualizado',
        cidade: 'Campinas',
      },
    })

    expect(cadastroAnimal.id).toEqual(criarCadastroAnimal.id)
    expect(cadastroAnimal.nome).toEqual('Totó Atualizado')
    expect(cadastroAnimal.cidade).toEqual('Campinas')
  })

  it('Não pode ser possível atualizar animal com id errado', async () => {
    await expect(() =>
      sut.execute({
        id: 999,
        data: {
          nome: 'Inexistente',
        },
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })
})
