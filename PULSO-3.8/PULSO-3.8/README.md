# PULSO

O **PULSO** é uma plataforma fitness desenvolvida como projeto acadêmico para a disciplina de **Desenvolvimento de Interfaces**. Seu objetivo é oferecer um ambiente simples e intuitivo para auxiliar os usuários na organização de sua rotina de atividades físicas e no acompanhamento de seus hábitos e resultados.

A plataforma reúne recursos voltados para o bem-estar e a evolução pessoal, permitindo registrar treinos, acompanhar a alimentação, monitorar o progresso físico e personalizar a experiência de navegação.

## Funcionalidades

- **Dashboard:** painel com um resumo das atividades e dos registros do usuário.
- **Treinos:** 33 exercícios organizados em 11 grupos musculares (peito, costas, ombros, bíceps, tríceps, antebraços, quadríceps, posterior de coxa, glúteos, panturrilhas e abdômen), com séries, repetições e orientação de execução. Também permite buscar, filtrar por grupo, criar exercícios personalizados, marcar como concluído e usar o temporizador de descanso.
- **Alimentação:** registro de refeições e acompanhamento de informações nutricionais.
- **Progresso:** registro de peso e acompanhamento da evolução física.
- **Perfil:** gerenciamento das informações e dos objetivos pessoais.
- **Recuperação de senha:** tela `recuperar-senha.html` (somente interface; veja a seção abaixo).
- **Acessibilidade:** botão fixo que abre um painel para mudar o tamanho da letra, ativar alto contraste, reduzir animações e restaurar o padrão.
- **Carrossel de imagens:** 4 fotos com passagem automática em loop (6 s, transição suave), setas, botões numerados e botão de pausar/retomar. Quem tem `prefers-reduced-motion` ativo começa com o carrossel pausado. A troca de foto usa fade com zoom suave e a legenda sobe ao aparecer (desligado com `prefers-reduced-motion`). As fotos vêm do Unsplash; para trocar uma, altere o `src` e o `alt` em `index.html`.
- **Personalização:** opções de aparência e navegação para melhorar a experiência do usuário.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- LocalStorage para armazenamento de dados no navegador
- Git e GitHub para versionamento e hospedagem do projeto

## Objetivos do projeto

O desenvolvimento do PULSO busca aplicar, na prática, conceitos fundamentais de desenvolvimento web, incluindo estruturação de páginas, estilização, programação com JavaScript, acessibilidade, usabilidade e organização de código.

Além disso, o projeto procura demonstrar como a tecnologia pode contribuir para uma rotina mais organizada, incentivando hábitos saudáveis e o acompanhamento da evolução individual.

## Execução

Para visualizar o projeto, acesse a página publicada pelo GitHub Pages ou baixe o repositório e abra o arquivo `index.html` em um navegador.

## Estrutura de pastas

```
index.html, login.html, recuperar-senha.html, perfil.html, dashboard.html,
treinos.html, alimentacao.html, progresso.html, contato.html
assets/
  css/  style.css · responsive.css · pages.css
  js/   main.js · auth.js · fitness.js · exercicios.js · tabs.js
  img/  logo-pulso.png · favicon.ico · favicon-32.png · apple-touch-icon.png · icon-192.png
```

`exercicios.js` guarda o catálogo de exercícios e as ilustrações do corpo (SVG inline, sem imagens externas). Para incluir um exercício, adicione uma linha em `exercicios`.

## Recuperação de senha

A tela `recuperar-senha.html` é **apenas a interface**: valida o formato do e-mail e mostra o andamento da solicitação, mas **não envia e-mail e não altera a senha**, porque o projeto não tem servidor nem serviço de autenticação. Hoje as senhas ficam no `localStorage`, sem proteção.

Para tornar a recuperação real no futuro, é preciso:

1. Um serviço de autenticação com envio de e-mail (por exemplo Firebase Authentication ou Supabase Auth, ambos com plano gratuito, ou um backend próprio).
2. Trocar o `setTimeout` de `iniciarRecuperacao()` em `assets/js/auth.js` pela chamada do serviço, por exemplo `sendPasswordResetEmail(auth, email)` no Firebase.
3. Responder sempre com a mesma mensagem, exista ou não a conta, para não revelar quais e-mails estão cadastrados.
4. Criar a página de nova senha que recebe o link do e-mail (token com validade curta e uso único) e passar o login a usar o serviço em vez do `localStorage`.

## Favicon

O ícone da aba (`assets/img/favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`) foi gerado a partir de `assets/img/logo-pulso.png`, sem alterar o desenho da logo. Os caminhos são relativos, então funcionam no GitHub Pages.

## Observação

O PULSO é um projeto acadêmico e demonstrativo. Os dados são armazenados localmente no navegador e não representam um serviço profissional de acompanhamento médico, nutricional ou físico.
