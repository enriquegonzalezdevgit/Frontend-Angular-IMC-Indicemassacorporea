import { Persona } from '../interfaces/personal';

export interface ResultadoImc {
  calculo: number;
  indice: string;
  clasificacion: string;
  obesidade: string;
}

const FAIXAS = [
  { ate: 18.5, indice: 'menor que 18,5', clasificacion: 'Magreza', obesidade: 'O' },
  { ate: 25, indice: 'entre 18,5 e 24,9', clasificacion: 'Normal', obesidade: 'O' },
  { ate: 30, indice: 'entre 25,0 e 29,9', clasificacion: 'Sobrepeso', obesidade: 'I' },
  { ate: 40, indice: 'entre 30,0 e 39,9', clasificacion: 'Obesidade', obesidade: 'II' },
  { ate: Infinity, indice: 'maior que 40,0', clasificacion: 'Obesidade Grave', obesidade: 'III' },
];

/** Peso em quilos e altura em centímetros. */
export function calcularImc({ peso, altura }: Pick<Persona, 'peso' | 'altura'>): ResultadoImc {
  const metros = altura / 100;
  const calculo = peso / (metros * metros);
  const { indice, clasificacion, obesidade } = FAIXAS.find(faixa => calculo < faixa.ate) ?? FAIXAS[FAIXAS.length - 1];
  return { calculo, indice, clasificacion, obesidade };
}
