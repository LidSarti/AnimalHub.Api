import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryCadastroAnimal } from '../repositories/in-memory/cadastro-animal-in-memory'
import { GetFiltrosUseCase } from './get-filtros'

let cadastroAnimalRepository: InMemoryCadastroAnimal
let sut: GetFiltrosUseCase

describe('Get Filtros Use Case', () => {
  beforeEach(() => {
    cadastroAnimalRepository = new InMemoryCadastroAnimal()
    sut = new GetFiltrosUseCase(cadastroAnimalRepository)
  })

  it('deve ser capaz de retornar os filtros disponíveis', async () => {
    await cadastroAnimalRepository.create({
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

    cadastroAnimalRepository.statusItems.push({ id: 1, descricao: 'Disponível' })
    cadastroAnimalRepository.porteItems.push({ id: 1, porte: 'Grande' })

    const { racas, estados, cidades, status, porteAnimal } = await sut.execute({})
    expect(racas).toContain('SRD')
    expect(estados).toContain('SP')
    expect(cidades).toContain('Limeira')
    
    expect(status).toEqual([
      expect.objectContaining({ descricao: 'Disponível' })
    ])
    
    expect(porteAnimal).toEqual([
      expect.objectContaining({ porte: 'Grande' })
    ])
  })

  it('não deve retornar duplicatas nos filtros de texto', async () => {
    await cadastroAnimalRepository.create({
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

    await cadastroAnimalRepository.create({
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

    const { racas, estados } = await sut.execute({})

    expect(racas).toHaveLength(1)
    expect(racas).toEqual(['SRD'])
    expect(estados).toHaveLength(1)
  })
})