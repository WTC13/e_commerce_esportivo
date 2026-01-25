$(document).ready(function() {
    // Simulação de banco de dados de produtos
    const produtos = [
        { id: 1, nome: "Tênis Ultra Boost", preco: 799.90, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },
        { id: 2, nome: "Camisa de Compressão", preco: 129.00, img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400" },
        { id: 3, nome: "Smartwatch Sport", preco: 1200.00, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" },
        { id: 4, nome: "Bola de Futebol Pro", preco: 180.50, img: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400" }
    ];

    let carrinho = [];

    // Renderizar Produtos
    function renderizarProdutos() {
        produtos.forEach(p => {
            $('#product-list').append(`
                <div class="col-md-3">
                    <div class="card h-100">
                        <img src="${p.img}" class="card-img-top" alt="${p.nome}">
                        <div class="card-body text-center">
                            <h5 class="card-title">${p.nome}</h5>
                            <p class="card-text fw-bold text-primary">R$ ${p.preco.toFixed(2)}</p>
                            <button class="btn btn-primary add-to-cart" data-id="${p.id}">
                                <i class="fas fa-cart-plus"></i> <a href="./produto.html" style="text-decoration: none; color: #ececec;">Adicionar</a>
                            </button>
                        </div>
                    </div>
                </div>
            `);
        });
    }

    // Adicionar ao carrinho
    $(document).on('click', '.add-to-cart', function() {
        const id = $(this).data('id');
        const produto = produtos.find(p => p.id === id);
        
        carrinho.push(produto);
        atualizarCarrinho();
        
        // Efeito visual simples
        alert(`${produto.nome} adicionado ao carrinho!`);
    });

    // Atualizar UI do carrinho
    function atualizarCarrinho() {
        $('#cart-count').text(carrinho.length);
        $('#cart-items').empty();
        
        let total = 0;
        carrinho.forEach((item, index) => {
            total += item.preco;
            $('#cart-items').append(`
                <li class="list-group-item d-flex justify-content-between align-items-center">
                    ${item.nome}
                    <span>R$ ${item.preco.toFixed(2)}</span>
                </li>
            `);
        });
        
        $('#cart-total').text(total.toFixed(2));
    }

    renderizarProdutos();
});

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o envio padrão do formulário

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Validação simples
        if (email && password) {
            alert('Formulário enviado com sucesso! (Esta é uma simulação)');
            // Aqui você faria uma requisição para a sua API de login
            // Exemplo:
            // fetch('/api/login', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify({ email, password })
            // })
            // .then(response => response.json())
            // .then(data => {
            //     if (data.success) {
            //         window.location.href = '/dashboard'; // Redireciona para a página principal
            //     } else {
            //         alert('E-mail ou senha incorretos.');
            //     }
            // });
        } else {
            alert('Por favor, preencha todos os campos.');
        }
    });
});