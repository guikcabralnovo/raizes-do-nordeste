let pedidos = [];
let total = 0;
let historicoPedidos = [];

function abrirCardapio() {
    document.getElementById("cardapio").style.display = "block";
    document.getElementById("pedido").style.display = "none";
    document.getElementById("confirmacao").style.display = "none";
    document.getElementById("historico").style.display = "none";
}

function adicionarPedido(produto, preco) {

    const pedidoExistente = pedidos.find(item => item.produto === produto);

    if (pedidoExistente) {
        pedidoExistente.quantidade++;
    } else {
        pedidos.push({
            produto: produto,
            preco: preco,
            quantidade: 1
        });
    }

    atualizarPedido();
}

function atualizarPedido() {

    document.getElementById("pedido").style.display = "block";
    document.getElementById("cardapio").style.display = "none";
    document.getElementById("confirmacao").style.display = "none";
    document.getElementById("historico").style.display = "none";

    const lista = document.getElementById("listaPedido");

    lista.innerHTML = "";

    total = 0;

    pedidos.forEach((item, index) => {

        const subtotal = item.preco * item.quantidade;

        total += subtotal;

        lista.innerHTML += `
            <li>
                ${item.produto} - R$ ${item.preco.toFixed(2).replace(".", ",")}
                <button onclick="diminuirQuantidade(${index})">−</button>
                ${item.quantidade}
                <button onclick="aumentarQuantidade(${index})">+</button>
                = R$ ${subtotal.toFixed(2).replace(".", ",")}
            </li>
        `;
    });

    document.getElementById("totalPedido").innerHTML =
        "<strong>Total: R$ " +
        total.toFixed(2).replace(".", ",") +
        "</strong>";
}

function aumentarQuantidade(index) {
    pedidos[index].quantidade++;
    atualizarPedido();
}

function diminuirQuantidade(index) {

    if (pedidos[index].quantidade > 1) {
        pedidos[index].quantidade--;
    } else {
        pedidos.splice(index, 1);
    }

    atualizarPedido();
}

function finalizarPedido() {

    if (pedidos.length === 0) {
        alert("Seu pedido está vazio!");
        return;
    }

    const numeroPedido = historicoPedidos.length + 1;

    historicoPedidos.push({
        numero: numeroPedido,
        itens: [...pedidos],
        total: total,
        status: "Recebido"
    });

    document.getElementById("cardapio").style.display = "none";
    document.getElementById("pedido").style.display = "none";
    document.getElementById("historico").style.display = "none";
    document.getElementById("confirmacao").style.display = "block";

    pedidos = [];
    total = 0;
}

function mostrarPedidos() {

    document.getElementById("cardapio").style.display = "none";
    document.getElementById("pedido").style.display = "none";
    document.getElementById("confirmacao").style.display = "none";
    document.getElementById("historico").style.display = "block";

    const historico = document.getElementById("listaHistorico");

    if (historicoPedidos.length === 0) {
        historico.innerHTML = "<p>Nenhum pedido realizado ainda.</p>";
        return;
    }

    historico.innerHTML = "";

    historicoPedidos.forEach(pedido => {

        historico.innerHTML += `
            <div class="pedido-historico">
                <h3>Pedido #${String(pedido.numero).padStart(3, "0")}</h3>
                <p>Status: <strong>${pedido.status}</strong></p>
                <p>Total: <strong>R$ ${pedido.total.toFixed(2).replace(".", ",")}</strong></p>
            </div>
        `;
    });
}
