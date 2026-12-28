import { calcularImc } from './imc';

describe('calcularImc', () => {

  it('calcula o índice com peso em quilos e altura em centímetros', () => {
    expect(calcularImc({ peso: 70.5, altura: 170 }).calculo).toBeCloseTo(24.39, 2);
  });

  it('classifica todas as faixas, inclusive nos limites', () => {
    const clasificar = (imc: number) => calcularImc({ peso: imc, altura: 100 }).clasificacion;
    expect(clasificar(18.4)).toBe('Magreza');
    expect(clasificar(18.5)).toBe('Normal');
    expect(clasificar(24.95)).toBe('Normal');
    expect(clasificar(25)).toBe('Sobrepeso');
    expect(clasificar(30)).toBe('Obesidade');
    expect(clasificar(40)).toBe('Obesidade Grave');
  });
});
