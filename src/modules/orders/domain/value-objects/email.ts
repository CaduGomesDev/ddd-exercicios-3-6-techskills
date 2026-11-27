export class Email {
  private constructor(private readonly value: string) {}

  static create(value: string): Email {
    const normalizado = (value ?? '').trim().toLowerCase();
    const formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoValido.test(normalizado)) {
      throw new Error(`E-mail invalido: ${value}`);
    }

    return new Email(normalizado);
  }

  getValue(): string {
    return this.value;
  }

  equals(other: Email): boolean {
    return other instanceof Email && this.value === other.value;
  }
}
