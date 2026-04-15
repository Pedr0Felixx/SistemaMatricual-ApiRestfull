// Credenciais
const SUPABASE_URL = 'URL';
const SUPABASE_KEY = 'KEY';

// Tabela Alunos
const URL = `${SUPABASE_URL}/rest/v1/alunos`;

const HEADERS = {
  'apikey': SUPABASE_KEY,
  'Authorization': `Bearer ${SUPABASE_KEY}`,
  'Content-Type': 'application/json'
};

// GET
async function listarAlunos() {
  try {
    const res = await fetch(`${URL}?select=*`, {
      headers: HEADERS
    });

    const data = await res.json();
    console.log(`Alunos:`, data);
    return data;

  } catch (err) {
    console.error(`Erro ao listar:`, err);
  }
}

// POST
async function cadastrarAluno(nome, email) {
  try {
    const res = await fetch(URL, {
      method: 'POST',
      headers: { ...HEADERS, 'Prefer': 'return=representation' },
      body: JSON.stringify({
        nome_aluno: nome,
        email: email
      })
    });

    const data = await res.json();
    console.log(`Aluno cadastrado:`, data);
    return data;

  } catch (err) {
    console.error(`Erro ao cadastrar:`, err);
  }
}

// PATCH
async function atualizarAluno(id, novoNome) {
  try {
    const res = await fetch(`${URL}?id_aluno=eq.${id}`, {
      method: 'PATCH',
      headers: { ...HEADERS, 'Prefer': 'return=representation' },
      body: JSON.stringify({
        nome_aluno: novoNome
      })
    });

    const data = await res.json();
    console.log(`Atualizado:`, data);

  } catch (err) {
    console.error(`Erro ao atualizar:`, err);
  }
}

// DELETE
async function deletarAluno(id) {
  try {
    await fetch(`${URL}?id_aluno=eq.${id}`, {
      method: 'DELETE',
      headers: HEADERS
    });

    console.log(`Aluno deletado (ID ${id})`);

  } catch (err) {
    console.error(`Erro ao deletar:`, err);
  }
}

// TESTE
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

teste();