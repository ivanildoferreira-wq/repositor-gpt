import { describe, expect, it } from 'vitest';
import { calcularNota, normalizarBusca, validarCatalogo, intercalarModalidades, ordenarRanking, type Projeto } from './domain';

describe('regras de avaliação', () => {
  it('calcula a média aritmética com quatro critérios de igual importância', () => {
    expect(calcularNota([4, 5, 4, 3])).toBe(4);
    expect(calcularNota([1, 2, 3, 4])).toBe(2.5);
    expect(calcularNota([4, 5, 5, 5])).toBe(4.75);
    expect(calcularNota([5, 5, 5, 5])).toBe(5);
  });
  it('rejeita notas ausentes, decimais e fora da escala', () => {
    expect(() => calcularNota([4, 5, 4])).toThrow();
    expect(() => calcularNota([4, 5.5, 4, 3])).toThrow();
    expect(() => calcularNota([4, 5, 4, 6])).toThrow();
  });
  it('normaliza acentos para busca', () => {
    expect(normalizarBusca('Inovação')).toBe(normalizarBusca('inovacao'));
  });
  it('rejeita IDs duplicados', () => {
    expect(() => validarCatalogo([{id:'NAC-001'},{id:'NAC-001'}])).toThrow();
  });
});
describe('catálogo intercalado',()=>{
  const p=(id:string,modalidade:Projeto['modalidade'])=>({id,modalidade} as Projeto);
  const e1=p('EXT-001','Mostra de Extensão'),e2=p('EXT-002','Mostra de Extensão');
  const n1=p('NAC-001','Mostra Nacional'),n2=p('NAC-002','Mostra Nacional'),n3=p('NAC-003','Mostra Nacional');
  it('alterna extensão e nacional e preserva o excedente',()=>{
    const original=[e1,e2,n1,n2,n3];
    expect(intercalarModalidades(original)).toEqual([e1,n1,e2,n2,n3]);
    expect(original).toEqual([e1,e2,n1,n2,n3]);
  });
  it('preserva listas de uma modalidade e listas vazias',()=>{
    expect(intercalarModalidades([n1,n2])).toEqual([n1,n2]);
    expect(intercalarModalidades([e1,e2])).toEqual([e1,e2]);
    expect(intercalarModalidades([])).toEqual([]);
  });
});

describe('classificação consecutiva',()=>{
  it('ordena por média, avaliações e código, sem repetir posições e sinaliza empates',()=>{
    const dados=[{id:'NAC-001',media:4.85,avaliacoes:5},{id:'EXT-001',media:4.85,avaliacoes:5},{id:'EXT-002',media:4.85,avaliacoes:7},{id:'NAC-002',media:4.66,avaliacoes:9}];
    const r=ordenarRanking(dados);
    expect(r.map(x=>x.id)).toEqual(['EXT-002','EXT-001','NAC-001','NAC-002']);
    expect(r.map(x=>x.posicao)).toEqual([1,2,3,4]);
    expect(r.map(x=>x.empate)).toEqual([false,true,true,false]);
    expect(r.filter(x=>x.id==='NAC-001')[0].posicao).toBe(3);
    expect(dados[0].id).toBe('NAC-001');
  });
});
