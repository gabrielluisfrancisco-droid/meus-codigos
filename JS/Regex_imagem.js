// 1. Pega o texto natural que o Agente mandou
const textoDaIA = $input.first().json.output || $input.first().json.text;

// 2. O Regex abaixo procura por qualquer link (http ou https) dentro do texto
const urlRegex = /(https?:\/\/[^\s]+)/g;
const linksEncontrados = textoDaIA.match(urlRegex);

// 3. Define as variáveis
let imagemUrl = null;
let mensagemTexto = textoDaIA;

if (linksEncontrados && linksEncontrados.length > 0) {
  // Se achou link, pega o primeiro
  imagemUrl = linksEncontrados[0];
  
 
   mensagemTexto = textoDaIA.replace(imagemUrl, "").trim();
}

// 4. Retorna os dados prontos para o IF e o Evolution
return {
  json: {
    texto: mensagemTexto,
    imagem_url: imagemUrl // Se não achou link, isso vai nulo
  }
};