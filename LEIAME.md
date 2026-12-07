# Retrospectiva 2026 · Guarapuava 207 anos

Site estático: não precisa de instalação nem de servidor. Funciona no GitHub Pages.

## Publicar no GitHub Pages
1. Crie um repositório e envie todos os arquivos desta pasta (index.html, conteudo.js, assets/ e fotos/).
2. No repositório, vá em Settings → Pages → Branch: main, pasta / (root) → Save.
3. Em alguns minutos o site fica disponível no endereço que o GitHub mostrar.

## Colocar um vídeo da série
Abra `conteudo.js`. No começo do arquivo está a lista `window.VIDEOS`, com uma linha por vídeo e a data de cada um.
Cole o link do Vimeo entre as aspas da linha certa, por exemplo:

    "semana-1-a": "https://vimeo.com/123456789",

Se o vídeo for não listado, use o link completo com o código final: `https://vimeo.com/123456789/abc123def0`.
Enquanto o link estiver vazio, o site mostra "Estreia em DD/MM".

Depois atualize a data de `window.ATUALIZADO`, logo abaixo, que aparece no rodapé.

## Mudar textos ou incluir um tópico
Tudo está em `conteudo.js`, dentro de `window.CONTEUDO`:
- `numeros`: os números da seção "O ano em números";
- `temas`: as sete semanas da série e os dois vídeos de cada uma;
- `estacoes`: as fotos da galeria;
- `futuro`: os itens de "O que vem em 2027";
- `secretarias`: uma ficha por secretaria (números, destaques, fala, planos para 2027 e a matéria completa).

Para um tópico novo, copie um bloco parecido, cole logo depois e troque os textos. Fotos novas vão em `fotos/`, em duas larguras (ex.: `nome-1600.jpg` e `nome-800.jpg`).

## Endereços
Cada secretaria tem seu próprio link, que pode ser usado nos posts: `seusite/#saude`, `#cultura`, `#educacao` e assim por diante.

Fotos: Zacalusni Vídeos e acervo da Prefeitura de Guarapuava.
