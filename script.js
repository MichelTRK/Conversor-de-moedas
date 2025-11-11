async function converterMoeda() {
  const valor = document.getElementById("valor").value;
  const moeda = document.getElementById("moeda").value;
  const resultado = document.getElementById("resultado");

  if (valor === "" || valor <= 0) {
    resultado.innerText = "Por favor, insira um valor válido.";
    return;
  }

  try {
    // Nova API gratuita e funcional
    const resposta = await fetch("https://open.er-api.com/v6/latest/BRL");
    const dados = await resposta.json();

    if (!dados.rates || !dados.rates[moeda]) {
      resultado.innerText = "Erro ao obter taxa de câmbio. Tente novamente.";
      return;
    }

    const taxa = dados.rates[moeda];
    const convertido = (valor * taxa).toFixed(2);

    resultado.innerText = `💰 R$ ${valor} = ${convertido} ${moeda}`;
  } catch (erro) {
    console.error(erro);
    resultado.innerText = "Erro ao converter. Verifique sua conexão.";
  }
}

