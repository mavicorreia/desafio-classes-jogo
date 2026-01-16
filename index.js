
class Heroi {
    
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque;

        switch (this.tipo.toLowerCase()) {
            case 'mago':
                ataque = 'magia';
                break;
            case 'guerreiro':
                ataque = 'espada';
                break;
            case 'monge':
                ataque = 'artes marciais';
            break;
            case 'ninja':
                ataque = 'shuriken';
                break;
            default:
                ataque = 'um ataque desconhecido';
        }

    console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}

//Área de Testes
// Criando objetos (instanciando a classe)
const heroi1 = new Heroi("Gandalf", 1000, "mago");
const heroi2 = new Heroi("Aragorn", 87, "guerreiro");
const heroi3 = new Heroi("Bruce Lee", 32, "monge");
const heroi4 = new Heroi("Hanzo", 25, "ninja");

const grupoDeHerois = [heroi1, heroi2, heroi3, heroi4];

console.log("*** Iniciando Batalha ***");
for (let i = 0; i < grupoDeHerois.length; i++) {
    grupoDeHerois[i].atacar();
}