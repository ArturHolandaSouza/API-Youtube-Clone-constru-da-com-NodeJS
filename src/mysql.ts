import mysql from 'mysql2/promise'; // Precisa instalar mysql e pacote de tipagem @types/mysql -D
import { config } from 'dotenv';

config();

const pool = mysql.createPool({ // Cria um pool de conexões com variáveis de ambiente
    user: process.env.USER_DATABASE, // Qual usuário agente vai utilizar para se conectar ao banco?
    password: process.env.PASSWORD_DATABASE, // Qual a senha do banco de dados?
    database: process.env.DATABASE, // A qual o banco que você quer se conectar?
    host: process.env.HOST_DATABASE, // Qual o host ou endereço IP? (localhost é a mesma coisa que 127.0.0.1)
    port: Number(process.env.PORT_DATABASE) // Qual a porta?
}); // Fazemos assim agora mas o correto é estes valores estarem inseridos em variáveis de ambiente
// Durante o desenvolvimento, as variáveis de ambiente têm esses valores locais, no entanto,
// quando se
//  coloca a aplicação em produção, essas variáveis serão alteradas. Vamos subir a
// aplicação para outra máquina que será responsáel por disponibilizar a aplicação para o
// público.
// Podemos ter difersos ambientes com variáveis de ambiente diferentes como:
// Ambiente de desenvolvimento
// Ambiente de teste
// Ambiente de produção

export { pool };