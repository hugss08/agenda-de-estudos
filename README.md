# Agenda de Estudos

Trabalho complementar da prova final de **Desenvolvimento Front-End II**.
IFPI – Campus São Raimundo Nonato · Tecnólogo em Sistemas para Internet · 2º módulo
Professor: Prof. Me. Igor Bezerra Reis

**Aluno:** Hugo Henrique Borges Costa

## Sobre o projeto

Página única onde o estudante registra as atividades que precisa entregar e acompanha o que já concluiu.
Feita com HTML, CSS, JavaScript puro e Bootstrap 5.3 (CDN).

Os dados ficam em um array de objetos no `js/script.js`. Nada é salvo: ao atualizar a página, a lista volta para as 3 atividades de exemplo.

## Como abrir

1. Baixe o projeto: no GitHub, clique em **Code → Download ZIP** e extraia a pasta (ou use `git clone`).
2. Abra o arquivo `index.html` no navegador (dois cliques).
3. É preciso estar com internet, porque o Bootstrap é carregado por CDN.

## Estrutura

- `index.html` → estrutura da página
- `css/style.css` → meus estilos (tema escuro, cards, card concluído, ajustes para celular)
- `js/script.js` → toda a lógica (array, cards, validação, busca, filtro, contadores)
- `README.md` → este arquivo

## O que funciona

- **R1** – Formulário com Disciplina, Atividade, Data de entrega (`type="date"`) e Prioridade (Alta, Média, Baixa), cada campo com seu `label`.
- **R2** – Validação ao enviar: nenhum campo vazio e Disciplina/Atividade com pelo menos 3 caracteres. O erro aparece em um `<small>` abaixo do campo e o que foi digitado continua no formulário.
- **R3** – Cadastro válido: a atividade entra no array com um id novo (1, 2, 3...; o id nunca é reaproveitado, mesmo depois de excluir), o formulário é limpo e um alert do Bootstrap avisa que deu certo.
- **R4** – O array começa com 3 atividades de exemplo. Cada atividade vira um card criado com `createElement`, mostrando disciplina, atividade, data e prioridade.
- **R5** – Botão **Concluir** risca o texto e deixa a borda do card verde (o botão vira **Desfazer**). Botão **Excluir** abre um modal do Bootstrap pedindo confirmação.
- **R6** – Busca por texto (evento `input`) junto com o filtro por prioridade (evento `change`). Quando nada combina, aparece “Nenhuma atividade encontrada.”.
- **R7** – Contadores de Total, Pendentes e Concluídas, atualizados a cada cadastro, conclusão e exclusão, com uma barra de progresso.
- **R8** – Navbar, container e grid, form-control/form-select, botões, cards, alert e modal do Bootstrap. Testado em 375 px de largura sem rolagem horizontal. Meu nome aparece no rodapé.

## O que não funcionou

Todos os requisitos (R1 a R8) funcionaram nos meus testes.

Limitações conhecidas:

- Os dados não ficam salvos ao atualizar a página (o enunciado não pede isso).
- A busca diferencia palavras com e sem acento (por exemplo, “estatistica” não encontra “Estatística”).