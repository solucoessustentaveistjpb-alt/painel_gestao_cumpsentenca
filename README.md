# Painel Gestão Cumprimento de Sentença

Painel estático de página única para apoiar o trabalho da 2ª Vara Especializada de Cumprimento de Sentença do TJPB. A aplicação abre no navegador e reúne consulta de processos, atalhos institucionais, gestão de produtividade e o manual de distribuição por subdígito.

## Acesso

Versão publicada no GitHub Pages:

https://solucoessustentaveistjpb-alt.github.io/painel_gestao_cumpsentenca/

Abra o endereço no navegador. A página carrega bibliotecas externas de interface, planilhas e gráficos, então é necessário acesso à internet.

O painel inicia em uma tela de acesso. Depois de entrar, use o menu lateral no computador ou a barra inferior no celular.

## Principais funcionalidades

### Consulta de Processos

- **Busca individual:** informe o número CNJ. O painel extrai o subdígito (os dois dígitos imediatamente antes do primeiro hífen), indica a equipe e o servidor responsável.
- **Busca em lote:** cole uma lista de números de processo e processe a distribuição. O resultado mostra processo, subdígito, servidor e equipe.

### Balcão & Serviços

Atalhos para portais usados no cartório, como ponto remoto, balcão virtual, ouvidoria, SEI, SAO/PJe, DJEN, DJE, DataJud e ferramentas de pesquisa. A mesma área permite baixar a planilha de cada equipe.

### Estação IA do Cartório

Área com modelos de minutas (decurso de prazo, ato ordinatório, trânsito em julgado e ofício requisitório) e um campo para redigir a instrução.

### Gestão de Produtividade

1. Cole o relatório do PJe ou importe planilha `.xlsx`, `.xls` ou `.csv`.
2. Clique em **Analisar e Distribuir Processos**.
3. Confira totais, erros e a distribuição por equipe e servidor.
4. Defina a meta (5, 15, 30 ou 60 dias) e a data do relatório.
5. Importe uma planilha mais recente para comparar quais processos avançaram ou continuam pendentes.
6. Use as subabas **Visão Geral & Equipes**, **Diagnóstico de Gargalos** e **Alertas Proativos & Ação**.
7. Exporte planilha Excel por servidor ou por equipe, e CSV da equipe.

### Manual & Suporte

Explica o cálculo do subdígito e apresenta a tabela de distribuição (00 a 99) organizada pelas duas equipes da vara.

### Aparência

O botão de tema alterna modo claro e modo escuro. A preferência fica salva no navegador.

## Dados, backup e importação

Os dados ficam no próprio navegador:

- `localStorage`: tema e preferências de acessibilidade.
- `IndexedDB` (`GestorCivelDB`): sessões de produtividade gravadas pelo botão **Salvar**.
- `sessionStorage`: incluído no backup do painel.

Cada navegador e cada computador guarda a própria cópia.

Na aba **Gestão de Produtividade**:

- **Salvar:** grava a sessão da data selecionada no histórico local.
- **Excluir c/ backup:** baixa um arquivo JSON com o estado do painel e, após confirmação, apaga os dados salvos neste navegador.
- **Restaurar:** importa um backup JSON e substitui os dados atuais deste navegador.
- **Limpar:** apaga memória, armazenamento local e cache do painel e recarrega a página.

Guarde o arquivo JSON de backup em local seguro. Ele pode conter dados de trabalho do cartório.

## Estrutura de arquivos

| Arquivo | Função |
| --- | --- |
| `index.html` | Painel completo (interface, regras de distribuição e scripts) |
| `README.md` | Esta documentação |
| `.nojekyll` | Permite a publicação estática no GitHub Pages |
| `.github/workflows/static.yml` | Publica o conteúdo do repositório no GitHub Pages |

## Como atualizar

1. Altere os arquivos no repositório.
2. Abra um Pull Request para a branch `main`.
3. Depois que as alterações forem mescladas na `main`, o GitHub Pages é atualizado automaticamente.

A versão publicada continua em:

https://solucoessustentaveistjpb-alt.github.io/painel_gestao_cumpsentenca/
