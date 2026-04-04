import { expect, describe, it, beforeEach, beforeAll } from 'vitest'
import { InMemoryCadastroAnimal } from "../repositories/in-memory/cadastro-animal-in-memory";
import { GetAnimalByIdUseCase } from "./get-animal-by-id";
import { ResourceNotFoundError } from './erros/resource-not-found-error';

let cadastroAnimalRepository: InMemoryCadastroAnimal
let sut: GetAnimalByIdUseCase

describe('Encontrar animal pelo ID', () => {
  beforeAll(async () => {
    cadastroAnimalRepository = new InMemoryCadastroAnimal()
    sut = new GetAnimalByIdUseCase(cadastroAnimalRepository)
  })
  it.each([
    { nome: 'Totó' },
    { nome: 'Rex' },
    { nome: 'Tintin' },
    { nome: 'Fred' }
  ])('Deve encontrar o animal $nome pelo ID', async ({ nome }) => {
    const criarCadastroAnimal = await cadastroAnimalRepository.create({
      nome,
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
      id: criarCadastroAnimal.id
    })
    
    expect(cadastroAnimal.id).toEqual(criarCadastroAnimal.id)
    expect(cadastroAnimal.nome).toEqual(nome)
  })
  
  it('Não pode ser possível encontrar animal com id errado', async () => {
    await expect(() => sut.execute({
        id: 5})
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })
})