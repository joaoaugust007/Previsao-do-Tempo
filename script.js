
// Logica para buscar a cidade e exibir a previsão do tempo 

// [X] 1- Saber quando o Botão for clicado
// [X] 2- Pegar o valor digitado no input
// [X] 3- Fazer a requisição para a API do OpenWeather
// [X] 4- Pegar os dados da API e exibir na tela



async function buscaCidade() {
    let inputCidade = document.querySelector('.input-cidade').value
    let caixa_menor = document.querySelector('.caixa-menor')
    let chave_key = "SUA CHAVE DE API AQUI !"


    let endereco = `https://api.openweathermap.org/data/2.5/weather?q=${inputCidade}&appid=${chave_key}&lang=pt_br&units=metric`
    let respostaServidor = await fetch(endereco)
    let dadosJSON = await respostaServidor.json()

    caixa_menor.innerHTML = `
        <h2 class="cidade">${dadosJSON.name}</h2>
        <p class="temperatura">${dadosJSON.main.temp}°C</p>
        <img class="icone" src="http://openweathermap.org/img/wn/${dadosJSON.weather[0].icon}.png" alt="icone do tempo">
        <p class="umidade">Umidade: ${dadosJSON.main.humidity}%</p>
        <button class="botao-sugestao">Sugestão de Roupa</button>
        <p class="resposta-ia">Resposta da IA</p>
    `
}

function detectarVoz() {
    let reconhecimento = new webkitSpeechRecognition()
    reconhecimento.lang = 'pt-BR'
    reconhecimento.start()
    
    
}