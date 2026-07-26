/* ============================================================
   ITENS DO MOSTRUÁRIO — FJ DisplayPro Tech
   ------------------------------------------------------------
   Este é o ÚNICO arquivo que você precisa editar para adicionar,
   alterar ou remover casos do mostruário. Não existe mais login
   de admin nem banco de dados — tudo é definido aqui, no código.

   COMO ADICIONAR UM NOVO ITEM:
   1. Copie um dos blocos { ... } abaixo (com a vírgula no final).
   2. Cole antes do "];" no final do arquivo.
   3. Preencha os campos:
      - title       → título do caso (aparece no card)
      - category    → uma das opções usadas nos filtros:
                      "TV Smart", "Monitor", "Notebook", "Outro"
      - model       → modelo do aparelho (opcional)
      - description → o que deu problema e o que foi feito
      - before      → caminho da foto de ANTES
      - after       → caminho da foto de DEPOIS
      - date        → data no formato "AAAA-MM-DD"

   COMO TROCAR AS FOTOS:
   - Coloque suas imagens (antes.jpg, depois.jpg, etc.) dentro
     da pasta /assets.
   - Aponte "before" e "after" para o caminho correto, por
     exemplo: "assets/minha-foto-antes.jpg"
   - Aceita .jpg, .png, .webp ou .svg.

   COMO REMOVER UM ITEM:
   - Apague o bloco { ... } correspondente (incluindo a vírgula).
   ============================================================ */

const SHOWCASE_ITEMS = [
  
  {
    title: "TV LG 55\" com tabs COF da V-COM queimados",
    category: "TV Smart",
    model: "LG 55\" LCD SVC Panel",
    description: "Display com todos os tabs COF da V-COM do lado direito queimados. Após a substituição por tabs COF novos, a imagem voltou 100%.",
    before: "assets/lg55-cof-antes.jpg",
    after: "assets/lg55-cof-depois.jpg",
    date: "2026-07-26"
  }

  // 👇 adicione novos itens aqui, seguindo o mesmo formato acima
];
