# ConectaMais  
O **ConectaMais** é um projeto desenvolvido durante o curso de **Programador Web**, com o objetivo de aplicar e consolidar os conhecimentos adquiridos nas principais tecnologias de desenvolvimento web. O sistema consiste em um **cadastro de pessoas físicas e jurídicas**, permitindo também o **login de usuários** e o redirecionamento para uma **página principal** após a autenticação.  

## Tecnologias Utilizadas  
**Banco de Dados:** MySQL  
**Ferramentas:** MySQL Workbench, XAMPP, VSCode  
**Front-end:** HTML, CSS, Bootstrap, JavaScript  
**Back-end:** Node.js  

## Estrutura do Projeto  
A organização dos arquivos segue o padrão de um projeto web com separação entre front-end e back-end:  
├── database/ (arquivos e scripts do banco de dados)  
├── node_modules/ (dependências do Node.js)  
├── public/ (arquivos públicos do front-end)  
│ ├── css/ (estilos da aplicação)  
│ ├── js/  
│ │ ├── login.js (lógica de autenticação do login)  
│ │ ├── validacoes.js (funções de validação de formulários)  
│ ├── cadastro.html (página de cadastro de usuários)  
│ ├── index.html (página principal após login)  
│ ├── login.html (página de login)  
├── src/  
│ ├── db.js (conexão e configuração do banco de dados)  
│ ├── server.js (servidor principal da aplicação em Node.js)  
├── .env (variáveis de ambiente, como credenciais do banco)  
├── package.json (dependências e scripts do Node.js)  
├── package-lock.json (controle das versões das dependências)  
└── readme.md (documentação do projeto)  

## Funcionalidades  
- Cadastro de pessoas físicas e jurídicas  
- Login com autenticação de usuário  
- Redirecionamento para a página principal após o login  
- Validação de formulários com JavaScript  
- Integração com banco de dados MySQL  


## Autor  
Projeto desenvolvido como parte do curso de **Programador Web** para fins de aprendizado e prática das tecnologias estudadas.
