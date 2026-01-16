class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque;

        // Estrutura de decisão para definir o tipo de ataque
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
                ataque = 'um ataque genérico';
        }

        console.log(`o ${this.tipo} ${this.nome} atacou usando ${ataque}`);
    }
}

// Criando objetos (
const heroi1 = new Heroi("Renato", 1000, "mago");
const heroi2 = new Heroi("Raimundo", 87, "guerreiro");

// Chamando o método atacar
heroi1.atacar(); 
heroi2.atacar(); 