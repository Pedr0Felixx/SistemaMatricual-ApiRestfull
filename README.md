Construindo um Sistema de Matrículas com Supabase
Sobre o projeto
Esse projeto é um sistema simples de cadastro de alunos usando JavaScript + Supabase.
A ideia é conectar um código JS direto com o banco de dados usando fetch, sem usar biblioteca externa.

Tecnologias usadas
JavaScript
Fetch API
Supabase (REST API)
SQL (criação da tabela)
Configuração do Banco (Supabase)

No SQL Editor do Supabase, usando:

SQL
CREATE TABLE alunos (
    id_aluno SERIAL PRIMARY KEY,
    nome_aluno VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    data_cadastro DATE DEFAULT CURRENT_DATE
);
Configuração no JavaScript
JavaScript

const SUPABASE_URL = 'URL';
const SUPABASE_KEY = 'KEY';

const URL = `${SUPABASE_URL}/rest/v1/alunos`;

const HEADERS = {
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${SUPABASE_KEY}`,
  'Content-Type': 'application/json'
};

Funções do sistema
Listar alunos, busca de todos os alunos do banco, cadastro de aluno, cria um novo aluno, atualizar aluno, atualiza o nome de um aluno pelo ID.
Deletar aluno, remove um aluno pelo ID.

Exemplo de uso (teste completo)
JavaScript
async function teste() {

  await cadastrarAluno("Arthur", "arthur@email.com");
  await cadastrarAluno("Marcelo", "marcelo@email.com");

  const alunos = await listarAlunos();

  const arthur = alunos.find(a => a.nome_aluno === "Arthur");

  if (arthur) {
    await atualizarAluno(arthur.id_aluno, "Arthur Silva");
  }

  const marcelo = alunos.find(a => a.nome_aluno === "Marcelo");

  if (marcelo) {
    await deletarAluno(marcelo.id_aluno);
  }

  await listarAlunos();
}

Como rodar o projeto
Criando um arquivo .js
Cola o código
Coloca sua URL e KEY do Supabase
Abre no navegador (ou usa extensão tipo Live Server)
Abre o console
Executa a função teste()