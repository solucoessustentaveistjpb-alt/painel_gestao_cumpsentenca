# Painel Gestão Cumprimento de Sentença

## Objetivo

Painel interno de página única da 2ª Vara Especializada de Cumprimento de Sentença do TJPB. Reúne consulta de processos por subdígito, atalhos do cartório, estação de minutas, gestão de produtividade e o manual de distribuição das equipes **EQUIPE NETO** e **EQUIPE JANAYNA**. Edilaerte permanece apenas como coordenador.

## Publicação

Versão publicada no GitHub Pages:

https://solucoessustentaveistjpb-alt.github.io/painel_gestao_cumpsentenca/

## Como usar

1. Abra o endereço no Chrome ou no Safari, no computador, tablet ou celular.
2. Entre com o acesso já preenchido na tela inicial.
3. No computador, use o menu lateral. No celular e no tablet em pé, use a barra inferior.
4. Consulte um processo, importe o relatório do PJe na aba **Gestão de Produtividade** e exporte as planilhas das equipes quando precisar.

O painel pode ser instalado como aplicativo (PWA) pelo menu do navegador, em **Instalar aplicativo** ou **Adicionar à Tela de Início**. Depois da primeira visita com internet, a casca do painel fica disponível offline.

## Onde os dados ficam salvos

Os dados de trabalho ficam **somente neste navegador**:

- `localStorage`: tema e preferências de acessibilidade.
- `IndexedDB` (`GestorCivelDB`): sessões de produtividade gravadas pelo botão **Salvar**.
- `sessionStorage`: incluído no backup do painel.

Não há sincronização automática entre aparelhos. Para levar os dados a outro navegador:

- **Exportar backup** baixa um arquivo JSON.
- **Compartilhar** usa o compartilhamento do aparelho quando disponível; se não houver, baixa o mesmo JSON.
- **Restaurar** importa o JSON e substitui os dados atuais deste navegador.
- **Excluir c/ backup** baixa o JSON e, após confirmação, apaga os dados salvos neste navegador.
- **Limpar** apaga memória, armazenamento local e cache do painel e recarrega a página.

Guarde o arquivo JSON em local seguro. Ele pode conter dados de trabalho do cartório.

## Como atualizar

1. Altere os arquivos deste repositório.
2. Envie as alterações para a branch `main`.
3. O GitHub Pages publica a nova versão automaticamente.

Depois da atualização, abra o painel online uma vez para o Service Worker renovar o cache offline.

A versão publicada continua em:

https://solucoessustentaveistjpb-alt.github.io/painel_gestao_cumpsentenca/
