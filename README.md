# Site do Dr. Gilvan Salvadori Ferro

Landing page estática em Next.js para o consultório no Boqueirão, Santos.

## Desenvolvimento

Use Node.js 20.9 ou superior.

```bash
npm ci
npm run dev
```

Acesse `http://localhost:3000`. O caminho `/dr-gilvan-salvadori` continua disponível para links existentes.

## Publicação

O domínio planejado é `drgilvansalvadori.com.br`. Confirme a grafia no Registro.br. Defina `SITE_URL=https://drgilvansalvadori.com.br` no build de produção. Esse valor alimenta os links canônicos, a imagem de compartilhamento, os dados estruturados e o sitemap. Builds sem domínio recebem `noindex` e o robots.txt fica sem link para o sitemap.

```bash
npm run lint
npm run typecheck
npm run build
```

Publique a pasta `out/` no host estático. Se usar o projeto já vinculado no Sites, habilite o acesso público no lançamento. Adicione o domínio ao host e use os registros DNS que ele fornecer no Registro.br. Após ativar o HTTPS, confira a raiz, a rota legada, o `robots.txt` e o `sitemap.xml` sem precisar entrar na conta. As duas rotas declaram a página inicial como canônica, e o sitemap inclui somente a raiz.

## Google Tag Manager

O contêiner `GTM-P6TKFZQ4` é carregado pelo layout global. Todos os links de WhatsApp têm `data-secao`, incluindo `header-mobile` no menu móvel. No GTM, use um acionador de clique em links e leia `data-secao` do link de WhatsApp para registrar a origem. Valide o acionamento no Tag Assistant usando a URL publicada.

## Links para anúncios

Os fragmentos abaixo abrem os respectivos cartões de tratamento. Coloque os parâmetros UTM antes do fragmento, como em `/?utm_source=google#tratamento-canal`.

| Tratamento | Fragmento e valor de `data-secao` |
| --- | --- |
| Cirurgia de siso | `tratamento-siso` |
| Restaurações dentárias | `tratamento-restauracoes` |
| Tratamento de canal | `tratamento-canal` |
| Ortodontia | `tratamento-ortodontia` |
