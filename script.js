const API_URL = "https://script.google.com/macros/s/AKfycbwGc9Sm0SQQWaJVJixHt75pK4B90AS_d4dkMkmitVN4_BSa8FSYBGDOH52ymdysPb5fuQ/exec";

async function confirmar() {
  const nome = document.getElementById("nome").value.trim();
  const quantidade = document.getElementById("quantidade").value;
  const mensagem = document.getElementById("mensagem");
  const btn = document.getElementById("btn");

  if (!nome) {
    mensagem.textContent = "Informe seu nome.";
    return;
  }

  // Desabilita o botão enquanto processa
  btn.disabled = true;
  btn.textContent = "Enviando...";
  mensagem.textContent = "";

  try {
    const resposta = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({ nome, quantidade })
    });

    const dados = await resposta.json();

    if (dados.status === "duplicado") {
      mensagem.textContent = "Você já confirmou sua presença.";
      btn.disabled = false;
      btn.textContent = "Confirmar Presença";
      return;
    }

    // Confirmado com sucesso — bloqueia de vez
    mensagem.textContent = "✅ Presença confirmada com sucesso!";
    btn.disabled = true;
    btn.textContent = "Presença Confirmada";

  } catch (erro) {
    mensagem.textContent = "Erro ao enviar. Tente novamente.";
    btn.disabled = false;
    btn.textContent = "Confirmar Presença";
    console.error(erro);
  }
}