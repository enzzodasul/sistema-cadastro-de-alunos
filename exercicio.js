//let tabuleiro = [[1,2,3],
//                [4,5,6],
//                [7,8,9]];

//console.log(tabuleiro[1][2])



//let valores =  [20, 45, 60, 15, 80]

//let resultado = valores.find(valor => valor > 50)
//console.log(resultado)


//let resultados = [-10, -5, 0, 10, 20]
//let resultado_da_busca = resultados.findIndex(resultado => resultado == -0)
//console.log(resultado_da_busca)


//const carro = {MARCA:"toyota",
//               MODELO:"corolla",
//               ANO:2023
//};
//let final = Object.keys(carro)   //mostra as chaves
//let final = Object.values(carro) // mostra os valores das chaves
//let final = Object.entries(carro)  // mostra os valores seguidos dos valores mais completo 
//console.log(final)


//const produto = {NOME:"Caneca",
//                 PREÇO:10.99,
//                 CATEGORIA:"Itens de casa" };
//
//console.log(Object.values(produto))


//let pessoa = {nome:"enzzo",
//              idade:26,
//              cidade:"Juiz de Fora"};
//
//console.log(Object.entries(pessoa))              



//function multiplicador(x){
//    return function(y){
//        return x * y}
//    }

//    console.log(multiplicador(2)(3))





//function saudacaoPersonalizada(prefixo){
//    return function(nome){
//    console.log(prefixo + " " + nome +"!");}
//}

//const saudacao = saudacaoPersonalizada("Boa Noite");

//saudacao("joao");
//saudacao("maria");



//let titulo = document.getElementById("titulo1");
//titulo1.innerText = "vaca verde"

//let titulo = document.getElementById("titulo1");
//let botao = document.getElementById("meuBotao");
//let botao2 = document.getElementById("meuBotao2");
//let paragrafo = document.getElementById("paragrafo");
//let contadorCliques = document.getElementById("contador");
//let botao3 = document.getElementById("resetar");

// botao.addEventListener("click",function() {
//    titulo.innerText= "Conteúdo alterado!";
//});


//botao.addEventListener("click",function(){
//    titulo.innerText = "vaca azul";
//    titulo.style.color = "red";
//    contador--;
//    contadorCliques.innerText = "Cliues: "+ contador;

//});

//botao2.addEventListener("click",function(){
//    paragrafo.style.color = "green";
//    paragrafo.style.fontSize = "40px";
//    contador++;
//    contadorCliques.innerText = "Cliques: "+ contador;
//
//})

//botao3.addEventListener("click",function(){
//    contador = 0;
//    contadorCliques.innerText = "contador";
//})

//setInterval(function(){
//    alert("isso aparece em 3 segundos!");
//},3000)


//setTimeout(function(){
    
//}, 9000);


//function esperarValor(valor){
//    return new Promise(function(resolve){
//        setTimeout(function(){
//            resolve(valor);
//        },2000);
//    });
//}



//botao.addEventListener("click",function(){
//    alert("você clicou no botão!")
//});

//function exibiralerta(){
//    alert("você clicou!")
//};

//botao.addEventListener("click",exibiralerta)

//botao.removeEventListener("click",exibiralerta)

//setTimeout(function(){
//    alert("essa mensagem aparece em 3 segundos");},1000);






//let contador = 0;

//let intervalo = setInterval(function(){
//    contador++;
//    console.log("contagem: " + contador);
//    if (contador === 5){
//        clearInterval(intervalo);
//    }
//},1000);




//let promessa = new Promise(function(resolve, reject){
    

//let sucesso = true;

//if (sucesso){
//    resolve("operação bem sucedida!");
//}
//else{
//    PromiseRejectionEvent("Algo deu errado.");
//}
//});


//promessa.then(function(resultado){
//    console.log(resultado); //"operacao bem sucedida"
//}) .catch(function(erro){
//    console.log(erro);      // "algo deu errado"
//});


//function alerta(){
//   alert("alerta na tela")
//};
//setTimeout(alerta,3000)



//contador = 0;
//botao.addEventListener("click",function(){
    
//    if (contador < 10 ){
//    contador++,
//    contadorCliques.innerText = contador
//    }
//});



//function doissegundos(valor, callback){
//   setTimeout(function(){
//    callback(valor);
//   },2000);
//}
//doissegundos("oi",function(resultado){
//    console.log(resultado);
//});



//function esperarValor(valor){
//    return new Promise(function(resolve){
//
//      setTimeout(function(){
//        resolve(valor);
//      },3000);
//    });
//}
//esperarValor("metodo 2").then(function(resultado){
//    console.log(resultado);
//});



//async function minhafuncao() {
//    return "resultado";
//    
//}

//minhafuncao().then(function(result){
//    console.log(result);
//});

//async function buscardados() {
//
//    let resposta = await fetch("https://jsonplaceholder.typicode.com/todos/1")
//    
//    let dados = await resposta.json()
//    console.log(dados);
//}
//buscardados();


//function carregarDados(callback) {
//    setTimeout(() => {
//        callback("Dados carregados");
//    }, 1000);
//}

//carregarDados(mensagem => {
//    console.log(mensagem);
//});


//function carregarDados(){
//    return new Promise(function(resolve){
//
//        setTimeout(()=> {
//            resolve("dados carregados");
//        },1000);
//    })
//}

//carregarDados().then(function(mensagem){
//    console.log(mensagem);
//});









//function primeiraEtapa() {
//    return new Promise(function(resolve) {
//        setTimeout(function() {
//            resolve("Primeira etapa concluída");
//        }, 1000);
//    });
//}

//function segundaEtapa() {
//    return new Promise(function(resolve) {
//        setTimeout(function() {
//            resolve("Segunda etapa concluída");
//        }, 1000);
//    });
//}

//primeiraEtapa()
//    .then(function(mensagem1) {
//        console.log(mensagem1);
//        return segundaEtapa();
//    })
//    .then(function(mensagem2) {
//        console.log(mensagem2);
//   })
//    .catch(function(erro) {
//        console.log("Erro:", erro);
//    });




//function buscarUsuario(id) {
//    return new Promise(function(resolve, reject) {
//        setTimeout(function() {
//            if (id > 0) {
//                resolve({ id: id, nome: "Usuário Exemplo" });
//            } else {
//                reject("ID inválido");
//            }
//        }, 1000);
//    });
//}

// função assíncrona para testar
//async function executar() {
//    try {
//        const usuario1 = await buscarUsuario(1);
//        console.log("Sucesso:", usuario1);
//
//        const usuario2 = await buscarUsuario(-1);
//        console.log("Sucesso:", usuario2);
//
//    } catch (erro) {
//        console.log("Erro:", erro);
//    }
//}

//executar();





//function buscarUsuario(id) {
//    return new Promise(function(resolve, reject) {
//        setTimeout(function() {
//            if (id > 0) {
//                resolve({ id: id, nome: "Usuário Exemplo" });
//            } else {
//                reject("ID inválido");
//            }
//        }, 1000);
//    });
//}

//async function executar() {
//    try {
//        const usuario1 = await buscarUsuario(1);
//        console.log("Sucesso 1:", usuario1);
//    } catch (erro) {
//        console.log("Erro 1:", erro);
//    }

//    try {
//        const usuario2 = await buscarUsuario(-1);
//        console.log("Sucesso 2:", usuario2);
//    } catch (erro) {
//        console.log("Erro 2:", erro);
//    }
//}

//executar();

document.getElementById("formulario").addEventListener("submit", function(event) {
  event.preventDefault(); // Impede o envio tradicional do formulário

  // Captura os valores dos campos
  let nome = document.getElementById("nome").value;
  let idade = document.getElementById("idade").value;
  let email = document.getElementById("email").value;

  // Validação dos campos
  if (!nome || nome.trim() === "") {
    alert("Por favor, preencha o campo 'Nome'.");
    return;
  }

  if (!idade || isNaN(idade) || idade <= 0) {
    alert("Por favor, insira uma idade válida.");
    return;
  }

  let emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,6}$/;
  if (!emailRegex.test(email)) {
    alert("Por favor, insira um e-mail válido.");
    return;
  }

  // Simula o envio dos dados via fetch
  fetch('https://meu-servidor.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ nome: nome, idade: idade, email: email })
  })
  .then(response => response.json())
  .then(data => {
    alert("Formulário enviado com sucesso!");
    console.log("Resposta do servidor:", data);
  })
  .catch(error => {
    alert("Ocorreu um erro ao enviar o formulário.");
    console.log(error);
  });
});