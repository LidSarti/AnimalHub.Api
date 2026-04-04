import { expect, describe, it, beforeAll } from 'vitest'
import { InMemoryCadastroAnimal } from '../repositories/in-memory/cadastro-animal-in-memory'
import { CreateAnimalUseCase } from './create-animal'

let cadastroAnimalRepository: InMemoryCadastroAnimal
let sut: CreateAnimalUseCase

describe('Cadastrar novo animal', () => {
  beforeAll(async () => {
    cadastroAnimalRepository = new InMemoryCadastroAnimal()
    sut = new CreateAnimalUseCase(cadastroAnimalRepository)
  })

  it('Deve cadastrar um novo animal com os dados recebidos', async () => {
    const { cadastroAnimal } = await sut.execute({
      data: {
        nome: 'Snow',
        raca: 'Coelho Branco',
        idade: 3,
        disponivel: 1,
        biografia: null,
        cidade: 'Limeira',
        estado: 'SP',
        tipo_animal: 3,
        porte_animal: 1,
      },
    })

    expect(cadastroAnimal.id).toBeDefined()
    expect(cadastroAnimal.nome).toBe('Snow')
    expect(cadastroAnimal.idade).toBe(3)
    expect(cadastroAnimal.cidade).toBe('Limeira')
  })
})
