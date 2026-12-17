# 🧊 O que tem na geladeira?

Aplicação front-end em **React** que sugere receitas a partir dos ingredientes que você já tem em casa.

Você marca o que tem na geladeira e o app mostra as receitas ordenadas pela **porcentagem de ingredientes que você já possui**, indicando o que falta em cada uma. Na página da receita, um **modo passo a passo** mostra uma etapa de cada vez, e as receitas preferidas podem ser salvas nas **favoritas**.

> MVP da disciplina **Desenvolvimento Front-end Avançado** (PUC-Rio).

---

## ✨ Funcionalidades

- **Seleção de ingredientes** por categoria, com busca que ignora acentos ("brocolis" encontra "Brócolis").
- **Cálculo de compatibilidade**: cada receita mostra quanto você já tem e quais ingredientes faltam. Sal, óleo e pimenta contam como itens que todo mundo tem.
- **Filtro "Só o que dá pra fazer agora"** e ordenação por compatibilidade ou por tempo de preparo.
- **Página da receita** com ingredientes marcados como "tem" ou "falta".
- **Modo passo a passo** com barra de progresso e navegação pelas setas do teclado.
- **Favoritas** salvas no `localStorage`, com busca e confirmação antes de limpar tudo.
- **Feedback visual**: indicadores de carregamento, mensagens de sucesso e erro, tooltips e mensagens de lista vazia.
- **Layout responsivo**, com menu em formato hambúrguer no celular.
- **Página 404** para endereços inexistentes.

## 🛠️ Tecnologias

- [React 19](https://react.dev/)
- [React Router 7](https://reactrouter.com/) (`react-router-dom`)
- [Vite](https://vite.dev/) (ambiente de desenvolvimento e build)
- CSS puro, com um arquivo por componente

## 📦 Instalação

### Pré-requisitos

- [Node.js](https://nodejs.org/) 20 ou superior (inclui o `npm`)
- Git

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/MarcusVinicius14/o-que-tem-na-geladeira.git

# 2. Entre na pasta do projeto
cd o-que-tem-na-geladeira

# 3. Instale as dependências
npm install

# 4. Rode o servidor de desenvolvimento
npm run dev
```

Depois abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

### Outros comandos

| Comando           | O que faz                                    |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Inicia o servidor de desenvolvimento         |
| `npm run build`   | Gera a versão de produção na pasta `dist/`   |
| `npm run preview` | Serve localmente a versão gerada pelo build  |

## 🗺️ Páginas e rotas

| Rota                                  | Página         | Descrição                                                 |
| ------------------------------------- | -------------- | --------------------------------------------------------- |
| `/`                                   | Início         | Apresentação, como funciona e receitas em destaque        |
| `/ingredientes`                       | Ingredientes   | Escolha do que você tem em casa                           |
| `/resultados?ingredientes=ovo,queijo` | Resultados     | Receitas ordenadas por compatibilidade                    |
| `/receita/:id`                        | Receita        | Detalhes, ingredientes e modo passo a passo               |
| `/favoritas`                          | Favoritas      | Receitas salvas                                           |
| `*`                                   | Não encontrada | Página 404 para qualquer endereço inexistente             |

### Hooks de navegação usados

- **`useNavigate`**: redireciona ao clicar em "Ver receitas", "Editar ingredientes" e "Voltar".
- **`useParams`**: lê o `:id` da receita em `/receita/:id`.
- **`useLocation`**: lê a query string (`?ingredientes=...`), mostra o endereço inválido na página 404 e volta a página para o topo a cada troca de rota.

## 🧩 Componentes reutilizáveis

| Componente         | Onde é usado                                                 |
| ------------------ | ------------------------------------------------------------ |
| `Header`           | Todas as páginas (via `Layout`)                              |
| `ReceitaCard`      | Início, Resultados, Favoritas                                |
| `ChipIngrediente`  | Ingredientes, Resultados, Receita                            |
| `BarraBusca`       | Ingredientes, Favoritas                                      |
| `Alerta`           | Início, Ingredientes, Resultados, Receita, Favoritas         |
| `Loader`           | Início, Ingredientes, Resultados, Receita, Favoritas         |
| `EstadoVazio`      | Ingredientes, Resultados, Receita, Favoritas, 404            |
| `ModalConfirmacao` | Ingredientes (limpar seleção), Favoritas (limpar favoritas)  |
| `Tooltip`          | Cards, Header, Resultados, Receita, BarraBusca               |
| `BotaoFavorito`    | ReceitaCard e página da Receita                              |

## 🔌 API simulada

Não há back-end. Os dados ficam em `src/data/receitas.json` e `src/data/ingredientes.json`, e o arquivo `src/services/api.js` devolve esses dados dentro de uma `Promise` com um pequeno atraso, simulando uma requisição de verdade.

Para **ver o estado de erro**, adicione `?erro=1` ao endereço de qualquer página que carrega dados. Exemplo:

```
http://localhost:5173/favoritas?erro=1
```

## 📁 Estrutura de pastas

```
src/
├── components/        # Componentes reutilizáveis (cada um com seu .jsx e .css)
│   ├── Alerta/
│   ├── BarraBusca/
│   ├── BotaoFavorito/
│   ├── ChipIngrediente/
│   ├── EstadoVazio/
│   ├── Header/
│   ├── Layout/
│   ├── Loader/
│   ├── ModalConfirmacao/
│   ├── ReceitaCard/
│   ├── Rodape/
│   └── Tooltip/
├── context/           # FavoritasContext (estado global das favoritas)
├── data/              # JSONs que simulam a API
├── hooks/             # useRequisicao (carregamento, erro e nova tentativa)
├── pages/             # Uma pasta por página/rota
├── services/          # api.js (requisições simuladas)
├── styles/            # Estilos globais e variáveis de cor
├── utils/             # Funções puras (compatibilidade, URL, texto)
├── App.jsx            # Definição das rotas
└── main.jsx           # Ponto de entrada (BrowserRouter + Provider)
```
