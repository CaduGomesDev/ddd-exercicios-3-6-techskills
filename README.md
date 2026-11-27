# DDD com Node.js - exercícios 3 a 6

Minhas respostas aos exercícios 3 a 6 do módulo "Estruturando Projetos Node.js com DDD", usando o cenário da LionsShop. Feito em TypeScript e testado com Jest.

## Rodar

```
npm install
npm test
```

## O que tem aqui

| Exercício | Onde |
|---|---|
| 3 - Protegendo regras na entidade | `src/modules/orders/domain/entities/order.ts` |
| 4 - Objeto de valor Email | `src/modules/orders/domain/value-objects/email.ts` |
| 5 - Objeto de valor Money | `src/modules/orders/domain/value-objects/money.ts` e `respostas/ex5-dinheiro-em-ponto-flutuante.md` |
| 6 - Entidade com objetos de valor | `src/modules/orders/domain/entities/order-item.ts` e o `total()` em `order.ts` |

Os testes ficam em `src/__tests__`.

## Algumas decisões

- O `status` do pedido é privado e só muda por `cancel()` e `ship()`. Coloquei o `ship()` porque sem ele não tinha como testar a regra de não cancelar pedido enviado.
- O `Email` tem construtor privado, então a única forma de criar é pelo `Email.create()`, que já valida e normaliza. Não existe `Email` inválido circulando no sistema.
- O `Money` guarda centavos em inteiro e todo método devolve uma instância nova. A explicação do problema do `0.1 + 0.2` está na pasta `respostas`.
- O `total()` do pedido só soma os `subtotal()` dos itens usando `Money`, sem nenhuma conta com float no meio.
