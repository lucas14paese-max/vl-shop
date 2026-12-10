# VL SHOP — pacote de lançamento

## O que já está pronto
- Loja responsiva para celular e computador.
- Catálogo com filtros e ordenação.
- Sacola com quantidade, remoção e subtotal.
- Pedido montado automaticamente para WhatsApp.
- Links de Instagram e WhatsApp configuráveis.
- SEO básico, Open Graph para compartilhamento, favicon, manifesto e robots.txt.
- Páginas-modelo de privacidade e trocas/devoluções.
- Kit inicial de conteúdo para Instagram em `KIT-REDES-SOCIAIS.md`.

## O que você PRECISA personalizar antes de publicar
1. O WhatsApp comercial e Instagram já estão configurados em `js/config.js`.
2. O pedido é enviado ao WhatsApp; pagamento será combinado diretamente no atendimento, conforme solicitado.
3. Edite a lista `products` em `js/app.js`: nomes, preços, descrições, categorias e artes. Os produtos e preços atuais são exemplos.
4. Substitua as artes gráficas por fotos reais das peças para uma loja comercial convincente. Use imagens próprias ou licenciadas.
5. Complete e revise `politica.html` e `trocas.html`, incluindo os dados reais da empresa e os procedimentos praticados.
6. Confirme estoque, tamanhos, medidas, frete e prazos antes de aceitar pedidos.

## Como testar localmente
- Extraia a pasta.
- Abra a pasta no VS Code.
- Instale/abra a extensão Live Server (opcional).
- Clique com o botão direito em `index.html` e escolha “Open with Live Server”.
- Teste filtros, sacola, quantidade e checkout com seu próprio WhatsApp configurado.

## Como publicar gratuitamente
### Netlify
1. Crie uma conta em https://www.netlify.com/.
2. Entre em “Add new site” / “Deploy manually”.
3. Arraste a pasta `vl_shop_lancamento` (ou o conteúdo dela) para a área de deploy.
4. O Netlify fornecerá um endereço público.
5. Em “Domain management”, você poderá conectar um domínio próprio.

### GitHub Pages — opção escolhida
1. Entre em https://github.com/ e crie um repositório público chamado `vl-shop`.
2. Extraia este ZIP no computador.
3. Dentro do repositório, use Add file > Upload files e envie o conteúdo da pasta `vl_shop_lancamento` (não envie a pasta ZIP). Os arquivos `index.html`, `css`, `js` e `assets` devem ficar na raiz do repositório.
4. Faça commit das alterações.
5. Abra Settings > Pages.
6. Em Build and deployment, selecione Deploy from a branch; escolha a branch `main` e a pasta `/ (root)`, depois salve.
7. Aguarde a publicação e abra o endereço indicado na própria página Pages. Normalmente será `https://SEU-USUARIO.github.io/vl-shop/`.
8. Teste o site pelo celular e computador. Se atualizar arquivos depois, faça novo commit e aguarde o Pages publicar a versão nova.

## Limitações importantes
Este é um site estático. O pedido é encaminhado para o WhatsApp; não há painel administrativo, banco de dados, controle de estoque em tempo real, cálculo automático de frete ou pagamento online. Para vender com Pix/cartão dentro do site, será necessário integrar um checkout/plataforma de e-commerce e configurar credenciais com segurança. Nunca coloque chaves secretas de pagamento no JavaScript público.
