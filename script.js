
const API = "http://localhost:5000";

// Listar os itens cadastrados
async function carregarItens() {
    const resposta = await fetch(`${API}/itens`);
    const itens = await resposta.json();

    const tabela = document.getElementById("tabela-itens");
    tabela.innerHTML = "";

    itens.forEach(item => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${item.id}</td>
            <td>${item.titulo}</td>
            <td>${item.descricao || ""}</td>
            <td>${item.local_encontrado}</td>
            <td>${item.data_encontro}</td>
            <td>${item.status || "Disponível"}</td>
            <td>
                ${item.status !== "Devolvido" ?
                `<button onclick="devolverItem(${item.id})">Devolver</button>`
                : `Retirado por: <b>${item.retirado_por || ""}</b>`
            }
                <button onclick="excluirItem(${item.id})" 
                style="background:red;">Excluir</button>
            </td>
        `;

        tabela.appendChild(linha);
    });
}

// Cadastrar novo item
document.getElementById("form-cadastro").addEventListener("submit", async (e) => {
    e.preventDefault();

    const dados = {
        titulo: document.getElementById("titulo").value,
        descricao: document.getElementById("descricao").value,
        local_encontrado: document.getElementById("local_encontrado").value,
        data_encontro: document.getElementById("data_encontro").value
    };

    const resposta = await fetch(`${API}/itens`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    });

    if (resposta.ok) {
        alert("Item cadastrado com sucesso!");
        e.target.reset();
        carregarItens();
    } else {
        alert("Erro ao cadastrar item!");
    }
});

// Devolver item
async function devolverItem(id) {
    const nome = prompt("Digite o nome de quem retirou o item:");

    if (!nome) {
        return;
    }

    const resposta = await fetch(`${API}/itens/${id}/devolver`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            retirado_por: nome
        })
    });

    const resultado = await resposta.json();

    if (resposta.ok) {
        alert("Devolução registrada com sucesso!");
        carregarItens();
    } else {
        alert(resultado.erro);
    }
}

// Excluir item
async function excluirItem(id) {
    if (!confirm("Deseja realmente excluir este item?")) {
        return;
    }

    const resposta = await fetch(`${API}/itens/${id}`, {
        method: "DELETE"
    });

    if (resposta.ok) {
        carregarItens();
    } else {
        alert("Erro ao excluir item!");
    }
}

// Carregar itens ao abrir a página
carregarItens();
