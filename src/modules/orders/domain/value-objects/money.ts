export class Money {
  private constructor(private readonly cents: number) {
    if (!Number.isInteger(cents)) {
      throw new Error('Money precisa ser um numero inteiro de centavos');
    }
    if (cents < 0) {
      throw new Error('Money nao pode ser negativo');
    }
  }

  static fromCents(cents: number): Money {
    return new Money(cents);
  }

  static zero(): Money {
    return new Money(0);
  }

  getCents(): number {
    return this.cents;
  }

  add(other: Money): Money {
    return new Money(this.cents + other.cents);
  }

  multiply(factor: number): Money {
    return new Money(Math.round(this.cents * factor));
  }

  percent(percentage: number): Money {
    return new Money(Math.round((this.cents * percentage) / 100));
  }

  equals(other: Money): boolean {
    return this.cents === other.cents;
  }

  toString(): string {
    return `R$ ${(this.cents / 100).toFixed(2).replace('.', ',')}`;
  }
}
