// Lista de vendas
let vendas = [];

// Adicionar venda
function adicionarVenda() {
    let produto = document.getElementById("produto").value;
    let preco = Number(document.getElementById("preco").value);
    let qtd = Number(document.getElementById("quantidade").value);
    let data = document.getElementById("data").value;
    let total = preco * qtd;

    vendas.push({ produto, preco, qtd, data, total });

    // Atualiza tabela
    let tabela = document.getElementById("tabela");
    tabela.innerHTML = "";
    vendas.forEach(v => {
        tabela.innerHTML += `
        <tr>
            <td>${v.produto}</td>
            <td>${v.preco}</td>
            <td>${v.qtd}</td>
            <td>${v.data}</td>
            <td>${v.total}</td>
        </tr>`;
    });

    atualizarGrafico();
}

// Conversor de moedas
function converter() {
    let valor = Number(document.getElementById("valor").value);
    let moeda = document.getElementById("moeda").value;

    let taxas = { USD: 0.20, EUR: 0.18, AOA: 165 };
    let resultado = valor * taxas[moeda];

    document.getElementById("resultado").innerText =
        "Convertido: " + resultado.toFixed(2) + " " + moeda;
}

// Atualiza gráfico
function atualizarGrafico() {
    let produtos = [];
    let totais = [];

    vendas.forEach(v => {
        if (!produtos.includes(v.produto)) {
            produtos.push(v.produto);
            totais.push(v.total);
        } else {
            let index = produtos.indexOf(v.produto);
            totais[index] += v.total;
        }
    });

    if (window.meuGrafico) window.meuGrafico.destroy();

    const ctx = document.getElementById('grafico').getContext('2d');
    window.meuGrafico = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: produtos,
            datasets: [{
                label: 'Total de Vendas',
                data: totais,
                backgroundColor: '#1e88e5'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                title: { display: true, text: 'Vendas por Produto' }
            }
        }
    });
}

// Exportar Excel
function exportarExcel() {
    if (vendas.length === 0) { alert("Nenhuma venda para exportar!"); return; }
    let ws = XLSX.utils.json_to_sheet(vendas);
    let wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Vendas");
    XLSX.writeFile(wb, "vendas.xlsx");
}

// Exportar Word
function exportarWord() {
    if (vendas.length === 0) { alert("Nenhuma venda para exportar!"); return; }
    let conteudo = `
    <html>
    <head><meta charset="UTF-8"><title>Vendas</title></head>
    <body>
        <h2>Relatório de Vendas</h2>
        <table border="1" style="border-collapse: collapse; width: 100%;">
            <tr>
                <th>Produto</th><th>Preço</th><th>Quantidade</th><th>Data</th><th>Total</th>
            </tr>
            ${vendas.map(v => `<tr>
                <td>${v.produto}</td>
                <td>${v.preco}</td>
                <td>${v.qtd}</td>
                <td>${v.data}</td>
                <td>${v.total}</td>
            </tr>`).join('')}
        </table>
    </body>
    </html>`;
    let blob = new Blob(["\ufeff", conteudo], { type: 'application/msword' });
    let link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'vendas.doc';
    link.click();
}