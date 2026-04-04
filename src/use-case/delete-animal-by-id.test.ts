import { expect, describe, it, beforeEach, beforeAll } from 'vitest'
import { InMemoryCadastroAnimal } from "../repositories/in-memory/cadastro-animal-in-memory";
import { DeleteAnimalByIdUseCase } from "./delete-animal-by-id";
import { ResourceNotFoundError } from './erros/resource-not-found-error';

let cadastroAnimalRepository: InMemoryCadastroAnimal
let sut: DeleteAnimalByIdUseCase

describe('Deletar animal pelo ID', () => {
  beforeAll(async () => {
    cadastroAnimalRepository = new InMemoryCadastroAnimal()
    sut = new DeleteAnimalByIdUseCase(cadastroAnimalRepository)
  })

  it('Deve deletar o animal pelo ID', async () => {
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
    
    await sut.execute({
      id: criarCadastroAnimal.id
    })
    
    const animal = await cadastroAnimalRepository.findById(criarCadastroAnimal.id)
    expect(animal).toBeNull()
  })
  
  it('Não pode ser possível deletar animal com id errado', async () => {
    await expect(() => sut.execute({
        id: 999
    })).rejects.toBeInstanceOf(ResourceNotFoundError)
  })
})