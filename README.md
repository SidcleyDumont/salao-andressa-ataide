# Salão Andressa Ataide — Landing Page demonstrativa

Site estático em HTML, CSS e JavaScript. É um projeto separado da Barbearia Premium.

## Arquivos
- `index.html`: estrutura e conteúdo.
- `styles.css`: identidade visual e responsividade.
- `config.js`: número de WhatsApp e nome do salão.
- `script.js`: menu mobile, data mínima e formulário de solicitação.

## Executar localmente
Abra a pasta no VS Code e use Live Server no `index.html`. Não há dependências npm.

## Antes de apresentar ou publicar
1. Confirme com Andressa os serviços realmente oferecidos e atualize os exemplos em `index.html`.
2. Atualize `config.js` com o WhatsApp oficial do salão, somente dígitos (55 + DDD + número).
3. Atualize endereço, horários e demais informações.
4. Substitua as imagens ilustrativas por fotos reais autorizadas.
5. Não publique avaliações fictícias; este protótipo não inclui depoimentos inventados.
6. Teste o formulário em computador e celular.

## Agendamento
O formulário envia uma solicitação por WhatsApp com nome, telefone, serviço, data, horário e observações. Ele não consulta agenda nem confirma disponibilidade automaticamente. A equipe precisa responder e confirmar o horário.

## Publicar
Envie os arquivos para um repositório GitHub e importe o repositório na Vercel como site estático, sem comando de build.

Instagram configurado: https://www.instagram.com/salaoandressaataide/ (links no menu, contato e rodapé).


## Atualização com fotos e horários
- A pasta `assets/` contém fotos reais fornecidas para a galeria.
- Horários informados: segunda a sexta, 09h às 18h; sábado, 09h às 17h.
- O formulário envia uma solicitação ao WhatsApp configurado em `config.js`; a equipe ainda precisa confirmar o horário.
- Os vídeos recebidos não foram incorporados nesta versão; a galeria atual utiliza fotografias estáticas.
