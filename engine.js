class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque;

        if (this.tipo === "mago") {
            ataque = "magia";
        } else if (this.tipo === "guerreiro") {
            ataque = "espada";
        } else if (this.tipo === "monge") {
            ataque = "artes marciais";
        } else if (this.tipo === "ninja") {
            ataque = "shuriken";
        }

        return `O ${this.tipo} atacou usando ${ataque}`;
    }
}

function criarHeroi() {
    let nome = document.getElementById("nome").value;
    let idade = document.getElementById("idade").value;
    let tipo = document.getElementById("tipo").value;

    if (!nome || !idade || !tipo) {
        document.getElementById("resultado").innerText = "Preencha todos os campos!";
        return;
    }

    let heroi = new Heroi(nome, idade, tipo);
    document.getElementById("resultado").innerText = heroi.atacar();
}
