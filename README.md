# API Fitinity Community #

## Descrição ##

Esta API foi desenvolvida para o aplicativo Fitnity, que consiste em um aplicativo para pessoas que trabalham ou possuem interesse na área da saúde ou no estilo de vida fitness, apresentando artigos e insights.

Dessa forma a API possui rotas que foram desenvolvidas a partir da análise do protótipo presente no Figma, que apresenta uma tela inicial de login para cadastro e entrada no aplicativo, uma tela inicial que possui artigos sobre um estilo de vida mais saudável e dicas para melhorar a saúde, dividido por tópicos e apresentando também perfis dos escritores destes artigos, que após o usuário entrar nestes artigos, aparecem textos e imagens, assim como a foto do escritor do artigo, seu nome e a data na qual o artigo foi publicado, os usuários também possuem a opção de favoritar um artigo. Também podem realizar buscas por artigos específicos. 

Já na parte do perfil dos usuários, cada perfil de usuário possui seus dados pessoais, como nome, email, número de telefone, senha e informações sobre redes sociais como Linkedin, Instagram e opções de privacidade que permitem informar quais informações serão exibidas aqueles que visitam seu perfil, assim como uma opção para sair de sua conta, também podem ver os artigos que já publicaram e publicar artigos, ver as pessoas que seguem e as que as seguem e visualizar os artigos favoritados.

Ainda podem acessar o perfil de outros usuários e visualizar quais artigos postaram, quais são as pessoas em comum que seguem com aquele usuário, demonstrando as conexões entre eles e as informações de contato dessa pessoa, como número de telefone, email, link para o Instagram e link para o Linkedin, mas estas informações podem ser exibidas ou não, visto que há a opção supracitada de privacidade, que limita a visibilidade dos posts ou artigos e também quais informações os outros poderão ver ao acessarem seu perfil.

## Ferramentas Tecnológicas ##

Para o desenvolvimento deste sistema foram utilizadas as seguintes linguagens de programação, frameworks e bibliotecas:

**JavaScript**: Linguagem de programação para a criação de páginas e aplicações Web.

**Node.js**: Ambiente de execução open-source para JavaScript.

**Express.js**: Framework web minimalista e flexível para Node.js, utilizado para a criação de APIs e aplicações web de forma rápida e organizada.

**JWT(JSON Web Token)**: Padrão aberto de transmissão de informações em formato JSON de forma compacta, verificável e confiável entre partes, utilizado para a autenticação da API.

**bcrypt**: Função de hash para senhas, aumentando a segurança das senhas e impedindo o sucesso de ataques de força bruta.

**MySQL**: Sistema de Gerenciamento de Banco de Dados (SGBD) open source, utilizado para a persistência de dados,a criação das tabelas e a realização de consultas.

**Multer**: Middleware para Node.js utilizado para o processamento de requisiçÕes multipart/form-data para upload de arquivos.

**Git e GitHub**: Git é um sistema de versionamento de código aberto e gratuito, e o GitHub é um repositório em nuvem utilizado por desenvolvedores para o gerenciamento do versionamento do código e para o desenvolvimento em equipe em diferentes locais.

**Swagger**: Conjunto de ferramentas para projetar, construir, documentar e testar APIs RESTful baseado na especificação do OpenAPI. Foi utilizado para a documentação e testes das rotas

**Sequelize**: ORM para Node.js compatível com diversos bancos de dados.

## Pré - Requisitos ##

Para executar este projeto é necessário ter instalado em seu computador as seguintes ferramentas tecnológicas acima citadas e suas respectivas versões:

**JavaScript**: ES2025+

**Node.js**: 24.22.1

**Express.js**: 5.3.0

**JWT(JSON Web Token)**: ^9.0.3

**bcrypt**: bcryptjs ^3.0.3

**MySQL**: 8.0.4 LTS + mysql2 ^3.24.6

**Multer**: ^2.5.0

**Git e GitHub**: 2.40

**Swagger**: swagger-ui-express ^5.0.1 + swagger-jsdoc ^6.3.0

**Sequelize**: ^6.37.7

## Instalação ##

Para a instalação destas ferramentas é preciso acesso a internet e um navegador.

Primeiramente, acesse o seguinte domínio para baixar o instalador do Node.js https://nodejs.org/dist/v24.22.3/node-v24.22.3-x64.msi e realize o processo de instalação

Após isso acesse o seguinte domínio para baixar o instalador o MySQL https://dev.mysql.com/get/Downloads/MySQLInstaller/mysql-installer-community-8.0.46.0.msi e realize o processo de instalação.

Em seguida acesse o seguinte domínio para baixar o instalador do Git https://github.com/git-for-windows/git/releases/download/v2.56.1.windows.1/Git-2.56.1-64-bit.exe e realize o processo de instalação.

Caso esteja utilizando o Linux ou outro sistema operacional, acesse os seguintes domínios e selecione o sistema operacional que está utilizando no momento:

https://nodejs.org/en/download

https://dev.mysql.com/downloads/

https://git-scm.com/install/windows ou /linux para linux ou /mac para macOS

Para clonar o repositório presente no GitHub utilize o seguinte comando na pasta onde deseja armazenar o projeto `git clone https://github.com/SamuelFATEC/API-Fitinity.git`

Em seguida abra o prompt de comando na pasta e insira o comando npm install para baixar as dependências do projeto.

## Configuração ##

Para configurar as variáveis de ambiente, acesse o arquivo .env.example e preencha as variáveis de ambiente, em seguida crie um arquivo .env e copie com ctrl+a para selecionar tudo e ctrl+c para copiar e cole no arquivo .env criado com ctrl+v. Lembre-se de que para isso você precisará ter as seguintes informações em mão:

PORT: Porta que a API irá rodar.

DB_HOST: Onde você irá hostear, utilize localhost de preferência

DB_PORT: Porta do banco de dados, 3306 por padrão

DB_USER: Usuário do banco de dados, utilize root que é o padrão

DB_PASSWORD: Senha que você inseriu na instalação do banco de dados

JWT_SECRET: Secret do JWT para criptografar a senha, recomendo utilizar este site para gerar um secret forte https://jwtsecretkeygenerator.com/pt/

## Execução ##

Para inicializar a API, certifique-se primeiro de que o banco de dados esteja em execução, após isso execute o seguinte comando `node server.js`. Desse modo o projeto deverá ser executado e estar rodando na porta selecionada, também será exibida uma mensagem mostrando em qual endereço o servidor está rodando e qual o endereço da documentação, ou em caso de erros será exibida uma mensagem de erro com os detalhes do erro.