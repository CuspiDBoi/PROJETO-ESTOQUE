const formulario = document.querySelector('#form-produto'); //seleciona o formulario
const botao = document.querySelector('.btn-submit');
const cadastroDeProdutos = []

formulario.addEventListener('submit', (e) => {
   e.preventDefault();
    
    capturaDados();
    monstraritems();
    window.location.href = "tela_de_controle.html";
});

function capturaDados(){
    let nomeProduto = document.querySelector("#nome").value;
    let codigoProduto = document.querySelector("#codigo").value;
    let categoriaProduto = document.querySelector("#categoria").value;
    let precoProduto = document.querySelector("#preco").value;
    let quantidadeProduto = document.querySelector("#quantidade").value;
    let descricaoProduto = document.querySelector("#descricao").value;

    const produto = 
    {
        nome_Do_Produto: nomeProduto,
        codigo_Do_Produto: codigoProduto,
        categoria_Do_Produto: categoriaProduto,
        preco_Do_Produto: precoProduto,
        quantidade_Do_Produto: quantidadeProduto,
        descricao_Do_Produto: descricaoProduto
    }

    cadastroDeProdutos.push(produto);  
    //console.log(cadastroDeProdutos)
    //console.log(cadastroDeProdutos[0].nome_Do_Produto); // Vai exibir: ddd
}


function monstraritems() {
    const saidaTeste = cadastroDeProdutos.map((produto, index) => 
        `<h1>Número: ${index + 1}</h1>
        <p><strong>Nome do produto: </strong>${produto.nome_Do_Produto}</p>
        <p><strong>Codigo do produto: </strong>${cadastroDeProdutos[index].codigo_Do_Produto}</p>
        <p><strong>Categoria do produto: </strong>${cadastroDeProdutos[index].categoria_Do_Produto}</p>
        <p><strong>Preço do produto: </strong>${cadastroDeProdutos[index].preco_Do_Produto}</p>
        <p><strong>Quantidade do produto: </strong>${cadastroDeProdutos[index].quantidade_Do_Produto}</p>
        <p><strong>Descrição do Produto: </strong>${cadastroDeProdutos[index].descricao_Do_Produto}</p>
        `
        
    );
    document.querySelector("#saidaTeste").innerHTML = saidaTeste.join('');
    
} 

