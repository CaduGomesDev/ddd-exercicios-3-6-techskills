import { Money } from '../modules/orders/domain/value-objects/money';

describe('Money', () => {
  it('guarda o valor em centavos', () => {
    expect(Money.fromCents(1990).getCents()).toBe(1990);
  });

  it('nao aceita centavos quebrados nem valor negativo', () => {
    expect(() => Money.fromCents(10.5)).toThrow('inteiro');
    expect(() => Money.fromCents(-1)).toThrow('negativo');
  });

  it('add devolve uma nova instancia e nao mexe nas originais', () => {
    const a = Money.fromCents(1000);
    const b = Money.fromCents(250);

    const soma = a.add(b);

    expect(soma.getCents()).toBe(1250);
    expect(a.getCents()).toBe(1000);
    expect(b.getCents()).toBe(250);
    expect(soma).not.toBe(a);
  });

  it('multiply devolve uma nova instancia', () => {
    const preco = Money.fromCents(1990);

    const total = preco.multiply(3);

    expect(total.getCents()).toBe(5970);
    expect(preco.getCents()).toBe(1990);
  });

  it('percent calcula a porcentagem arredondando o centavo', () => {
    expect(Money.fromCents(10000).percent(5).getCents()).toBe(500);
    expect(Money.fromCents(1999).percent(5).getCents()).toBe(100);
  });

  it('0.1 + 0.2 em float da errado, em centavos nao', () => {
    expect(0.1 + 0.2).not.toBe(0.3);

    const soma = Money.fromCents(10).add(Money.fromCents(20));

    expect(soma.equals(Money.fromCents(30))).toBe(true);
    expect(soma.toString()).toBe('R$ 0,30');
  });
});
