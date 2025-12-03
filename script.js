const result = document.querySelector("div#bitcoin-box");
const btn = document.querySelector("button#btn-bitcoin");
const key = "96583e70073395a50a9fefe0f797bb0177532be864e985d9c8befca6459d20f9";
let interval = null; // control variable

btn.addEventListener("click", (e) => {
  e.preventDefault();

  result.innerHTML = "";

  if (btn.textContent === "Consultar preço") {
    bitcoinRequest(); // função para fazer a requisição dos dados da API
    startUpdates(); // função para atualizar automaticamente os dados a cada 20 segundos
  } else {
    stopUpdates(); // função para parar as atualizações automáticas dos dados.
  }
});

function startUpdates() {
  btn.textContent = "Parar atualização";
  interval = setInterval(() => {
    showMessage("Atualizando...");
    setTimeout(() => bitcoinRequest(), 2000);
  }, 20000);
}

function stopUpdates() {
  clearInterval(interval);
  interval = null;
  showMessage("Clique no botão para ver o preço atual do Bitcoin!");
  btn.textContent = "Consultar Preço";
}

async function bitcoinRequest() {
  try {
    const url = `https://data-api.coindesk.com/index/cc/v1/latest/tick?market=ccix&instruments=BTC-USD&api_key=${key}`;

    const request = await fetch(url);
    const response = await request.json();
    const data = response.Data["BTC-USD"].VALUE; // pegando o valor do Bitcoin no objeto json
    convertPrice(data); // função recebe o valor em dólar americano e converte para Real
  } catch (error) {
    showMessage("Erro ao carregar preço. Tente novamente.");
    console.error("Erro na API:", error);
  }
}

function convertPrice(data) {
  const bitcoinUSD = `Valor em dólar: $${data.toLocaleString("en-US")}`;
  const convertToBRL = data * 5.5;
  const bitcoinBRL = `Valor em real: R$ ${convertToBRL.toLocaleString(
    "pt-BR"
  )}`;

  showBitcoinPrice(bitcoinBRL, bitcoinUSD); // função para exibir os dados no campo do html
}

function showBitcoinPrice(BRL, USD) {
  const prices = [BRL, USD]; // cria um array com os dados recebidos (real e dólar)
  result.innerHTML = "";
  prices.forEach((value) => {
    // para cada dado será criado um parágrafo no html para exibir o resultado
    const paragraphy = createP();
    paragraphy.innerText = value;
    result.appendChild(paragraphy); // adiciona o parágrafo da vez no loop na div do html
  });
}

function createP() {
  const p = document.createElement("p");
  return p;
}

function showMessage(msg) {
  result.textContent = msg; // função para exibir mensagens
}
