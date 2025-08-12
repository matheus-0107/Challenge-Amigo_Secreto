let amigos = [];
let sorteados = [];

function adicionarAmigo() {
    let nome = document.getElementById('amigo').value.trim();

    if (nome === '') {
        alert('Campo vazio. Por favor insira um nome!');
        return;
    }

    if (amigos.some(amigo => amigo.toLowerCase() === nome.toLowerCase())) {
        alert('Este nome já foi adicionado!');
        return;
    }

    amigos.push(nome);
    console.log(amigos);
    limparCampo();
    atualizarLista();
}

function limparCampo() {
    document.getElementById('amigo').value = '';
}

function atualizarLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = "";
    amigos.forEach(nomeAmigo => {
        let item = document.createElement('li');
        item.innerText = nomeAmigo;
        lista.appendChild(item);
    });
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Por favor adicione ao menos 2 amigos!');
        return;
    }

    let restantes = amigos.filter(amigo => !sorteados.includes(amigo));

    if (restantes.length === 0) {
        alert('Todos já foram sorteados!');
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * restantes.length);
    let amigoSorteado = restantes[indiceAleatorio];

    sorteados.push(amigoSorteado);
    console.log(sorteados);
    let resultado = document.getElementById('resultado');
    resultado.innerText = "Amigo sorteado: " + amigoSorteado;
}
