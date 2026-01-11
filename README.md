# 🧙‍♂️ Classes de um Jogo – Herói de Aventura

Pequeno projeto para demonstrar conceitos de JavaScript orientado a objetos criando uma classe genérica `Hero`.

## Descrição

O desafio consiste em implementar uma classe que represente um herói com as propriedades `name`, `age` e `type`, e um método `attack()` que imprime a ação de ataque do herói conforme seu `type`.

## Regras de Ataque

Tipos suportados e seus ataques:

| Tipo      | Ataque         |
| --------- | -------------- |
| Mago      | Magia          |
| Guerreiro | Espada         |
| Monge     | Artes Marciais |
| Ninja     | Shuriken       |

Heróis com tipos não mapeados são tratados exibindo `Tipo de herói desconhecido!`.

## Como executar

1. Tenha o Node.js instalado (versão moderna).
2. No terminal, execute:

```bash
node src/index.js
```

O arquivo principal está em [src/index.js](src/index.js).

## Exemplo de Uso

O projeto já inclui um exemplo em `src/index.js` que cria vários heróis e chama `attack()` para cada um.

Trecho de exemplo (resumido):

```javascript
const heroes = [
  new Hero("Arthas", 30, "Guerreiro"),
  new Hero("Jaina", 28, "Mago"),
  new Hero("Lee", 25, "Monge"),
  new Hero("Naruto", 22, "Ninja"),
  new Hero("Jack", 40, "Pirata"), // tipo não mapeado
];

heroes.forEach((hero) => hero.attack());
```

Saída esperada:

```
O Guerreiro atacou usando Espada!
O Mago atacou usando Magia!
O Monge atacou usando Artes Marciais!
O Ninja atacou usando Shuriken!
Tipo de herói desconhecido!
```

## Boas práticas e observações

- A implementação usa um objeto de mapeamento em vez de vários `if/else` para facilitar manutenção.
- É simples estender novos tipos de heróis adicionando entradas no objeto `attacks` em [src/index.js](src/index.js).

## Próximas melhorias sugeridas

- Adicionar testes unitários.
- Normalizar `type` (ex.: case-insensitive) para evitar problemas com maiúsculas/minúsculas.
- Exportar a classe `Hero` e criar uma CLI ou interface web.

## Autor

João Silva — Projeto educacional.

---
