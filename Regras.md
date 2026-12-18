# Regras do projeto — Animes World

Este documento define princípios para manter o Animes World consistente, fácil de evoluir e confiável. As regras se aplicam a novas funcionalidades e a alterações no código existente.

## Regra de ouro

Toda alteração, atualização ou nova funcionalidade deve seguir **todas** as regras deste documento, sem ignorar ou deixar nenhuma de lado. Se uma mudança parecer entrar em conflito com alguma regra, resolva o conflito antes de implementá-la e mantenha o conjunto completo de regras atendido.

## 1. Objetivo do aplicativo

- O app deve ajudar as pessoas a explorar animes, personagens e histórias de forma clara e agradável.
- Priorize informações úteis e uma navegação simples. Evite recursos que não contribuam para essa experiência.
- Não apresente como fato informações sobre animes que não tenham uma fonte confiável.

## 2. Organização e qualidade do código

- Use JavaScript e React Native, seguindo as versões e dependências já definidas no projeto.
- Mantenha componentes React pequenos, com responsabilidades claras e nomes que descrevam sua função.
- Coloque componentes reutilizáveis em `components/` e estilos compartilhados em `styles/`.
- Prefira reutilizar componentes e estilos existentes antes de criar duplicatas.
- Use nomes descritivos em inglês para arquivos, componentes, funções e variáveis, seguindo o padrão já adotado no código.
- Use `const` por padrão e `let` somente quando o valor precisar ser reatribuído. Não use `var`.
- Evite código duplicado, valores mágicos e dependências novas sem necessidade clara.
- Remova imports, estados, funções e comentários que não tenham utilidade.
- Preserve compatibilidade com Android e iOS. Se uma funcionalidade só funcionar em uma plataforma, trate essa diferença explicitamente.

## 3. Componentes e estado

- Componentes visuais devem receber dados e ações por props sempre que isso deixar seu comportamento mais previsível.
- Mantenha estado local no componente que o utiliza. Compartilhe estado somente quando mais de uma parte da interface precisar dele.
- Não altere diretamente arrays ou objetos do estado; crie novos valores ao atualizá-los.
- Trate estados de carregamento, conteúdo vazio e erro nas telas que buscam ou processam dados.
- Limpe timers, listeners e outras assinaturas quando o componente for desmontado.

## 4. Interface e acessibilidade

- Mantenha a identidade visual do app consistente entre telas, respeitando cores, tipografia, espaçamentos e componentes compartilhados.
- A interface deve se adaptar a diferentes tamanhos de tela e não depender de dimensões fixas sem necessidade.
- Use componentes nativos e áreas de toque confortáveis para ações interativas.
- Todo controle interativo deve ter propósito evidente e rótulo acessível quando necessário (`accessibilityLabel` e propriedades relacionadas).
- Não comunique estados ou categorias apenas por cor; combine cor com texto, ícone ou outra indicação.
- Verifique contraste e legibilidade, inclusive em textos menores.
- Respeite as áreas seguras do dispositivo e não esconda conteúdo atrás das barras do sistema.

## 5. Dados, rede e privacidade

- O acesso às funcionalidades do app exige que a pessoa esteja autenticada com e-mail e senha; telas e dados protegidos não devem ser exibidos antes do login.
- Valide o formato do e-mail e exija uma senha conforme os critérios definidos para autenticação. Não armazene nem registre senhas em texto puro.
- Informe erros de login de forma clara, sem revelar se um e-mail específico está cadastrado.
- Ofereça uma forma segura de encerrar a sessão e proteja as credenciais usando os mecanismos apropriados da plataforma ou do serviço de autenticação.
- Isole acesso a APIs e fontes de dados da apresentação da interface.
- Valide e trate dados externos antes de mostrá-los; a interface não deve presumir que uma resposta remota está sempre completa ou disponível.
- Mostre mensagens compreensíveis quando uma operação falhar e ofereça uma forma de tentar novamente quando fizer sentido.
- Não armazene chaves secretas, senhas ou tokens no código do aplicativo ou no repositório.
- Solicite e use somente os dados e permissões necessários para a funcionalidade.
- Não registre dados pessoais em logs nem os exponha em mensagens de erro.

## 6. Desempenho e recursos

- Evite renderizações, cálculos e requisições desnecessários, especialmente em listas longas.
- Use listas otimizadas do React Native para coleções extensas e forneça chaves estáveis aos itens.
- Prefira imagens locais ou fontes confiáveis, com dimensões adequadas e tratamento para falhas de carregamento.
- Evite bloquear a thread principal com tarefas demoradas.
- Carregue recursos pesados somente quando forem necessários.

## 7. Mudanças e dependências

- Faça alterações pequenas e coerentes com o objetivo da funcionalidade.
- Antes de adicionar uma biblioteca, confirme que as APIs do React Native ou do Expo já instaladas não resolvem o problema.
- Ao adicionar ou remover dependências, mantenha `package.json` e `package-lock.json` sincronizados.
- Não atualize versões de Expo, React Native ou bibliotecas sem avaliar compatibilidade com o restante do projeto.
- Não inclua arquivos gerados, credenciais, dados pessoais ou configurações locais no controle de versão.

## 8. Verificação das alterações

- Ao concluir uma mudança, revise o diff para identificar alterações acidentais, código não utilizado e inconsistências com estas regras.
- Quando houver testes ou verificações automatizadas relevantes, execute-os e informe o resultado.
- Para mudanças de interface, verifique pelo menos o fluxo afetado em um dispositivo ou emulador compatível quando isso estiver disponível.
- Se uma verificação não puder ser executada, registre claramente essa limitação.

