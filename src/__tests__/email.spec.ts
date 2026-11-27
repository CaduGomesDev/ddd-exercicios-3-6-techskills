import { Email } from '../modules/orders/domain/value-objects/email';

describe('Email', () => {
  it('cria um e-mail valido', () => {
    const email = Email.create('carlos@lionsshop.com');

    expect(email.getValue()).toBe('carlos@lionsshop.com');
  });

  it('normaliza para minusculas e tira espacos', () => {
    const email = Email.create('  Carlos@LionsShop.COM ');

    expect(email.getValue()).toBe('carlos@lionsshop.com');
  });

  it.each(['', 'carlos', 'carlos@', 'carlos@lionsshop', '@lionsshop.com', 'car los@lionsshop.com'])(
    'recusa "%s"',
    (valor) => {
      expect(() => Email.create(valor)).toThrow('E-mail invalido');
    },
  );

  it('dois e-mails com o mesmo valor sao iguais', () => {
    const a = Email.create('carlos@lionsshop.com');
    const b = Email.create('CARLOS@lionsshop.com');

    expect(a.equals(b)).toBe(true);
    expect(a).not.toBe(b);
  });

  it('e-mails diferentes nao sao iguais', () => {
    const a = Email.create('carlos@lionsshop.com');
    const b = Email.create('ana@lionsshop.com');

    expect(a.equals(b)).toBe(false);
  });
});
