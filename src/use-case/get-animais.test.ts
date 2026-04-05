import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryCadastroAnimal } from '../repositories/in-memory/cadastro-animal-in-memory'
import { GetAnimaisUseCase } from './get-animais'

let inMemoryRepository: InMemoryCadastroAnimal
let sut: GetAnimaisUseCase

describe('Get Animais Use Case', () => {
  beforeEach(() => {
    inMemoryRepository = new InMemoryCadastroAnimal()
    sut = new GetAnimaisUseCase(inMemoryRepository)
  })

  it('deve ser capaz de listar animais com paginação', async () => {
    for (let i = 1; i <= 15; i++) {
      await inMemoryRepository.create({
        id: 1,
        nome: `Animal ${i}`,
        raca: 'Vira-lata',
        idade: 2,
        status_id: 1,
        cidade: 'São Paulo',
        estado: 'SP',
        tipo_animal: 1,
        porte_animal: 1,
        biografia: '',
        disponivel: 1
      })
    }

    const response = await sut.execute({
      tipoAnimal: 0, 
      porteAnimal: 0, 
      raca: '', 
      estado: '', 
      cidade: '', 
      idade: 0, 
      status: 0, 
      pagina: 1
    })

    expect(response.animais).toHaveLength(12)
    expect(response.total).toBe(15)
  })

  it('deve filtrar animais por tipo e porte corretamente', async () => {
    await inMemoryRepository.create({
      id: 1,
      nome: 'Rex', 
      raca: 'Poodle', 
      idade: 5, 
      status_id: 1,
      cidade: 'Limeria', 
      estado: 'SP', 
      tipo_animal: 1, 
      porte_animal: 1,
      biografia: '',
      disponivel: 1
    })

    await inMemoryRepository.create({
      id: 1,
      nome: 'Thor', 
      raca: 'Pitbull', 
      idade: 3, 
      status_id: 1,
      cidade: 'Limeira', 
      estado: 'SP', 
      tipo_animal: 1, 
      porte_animal: 3,
      biografia: '',
      disponivel: 1
    })

    const response = await sut.execute({
      tipoAnimal: 1,
      porteAnimal: 3,
      raca: '', 
      estado: '', 
      cidade: '', 
      idade: 0, 
      status: 0, 
      pagina: 1
    })

    expect(response.animais).toHaveLength(1)
    expect(response.animais[0]?.nome).toBe('Thor')
    expect(response.total).toBe(1)
  })

  it('deve retornar uma lista vazia se nenhum filtro bater', async () => {
    await inMemoryRepository.create({
      id: 1,
      nome: 'Fifi', 
      raca: 'Pinscher', 
      idade: 10, 
      status_id: 1,
      cidade: 'Santos', 
      estado: 'SP', 
      tipo_animal: 1, 
      porte_animal: 1,
      biografia: '',
      disponivel: 1
    })

    const response = await sut.execute({
      tipoAnimal: 2,
      porteAnimal: 0, 
      raca: '', 
      estado: '', 
      cidade: '', 
      idade: 0, 
      status: 0, 
      pagina: 1
    })

    expect(response.animais).toHaveLength(0)
    expect(response.total).toBe(0)
  })
})