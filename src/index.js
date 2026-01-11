class Hero {
    constructor(name, age, type) {
        this.name = name;
        this.age = age;
        this.type = type;
    }

    attack() {
        let attack = "";

        if (this.type === "Mago") {
            attack = "Magia";
        } else if (this.type === "Guerreiro") {
            attack = "Espada";
        } else if (this.type === "Monge") {
            attack = "Artes Marciais";
        } else if (this.type === "Ninja") {
            attack = "Shuriken";
        } else {
            console.log("Tipo de herói desconhecido!");
            return;
        }

        console.log(`O ${this.type} atacou usando ${attack}!`);
    }
}

const hero1 = new Hero("Arthas", 30, "Guerreiro");
hero1.attack();
const hero2 = new Hero("Jaina", 28, "Mago");
hero2.attack();
const hero3 = new Hero("Lee", 25, "Monge");
hero3.attack();
const hero4 = new Hero("Naruto", 22, "Ninja");
hero4.attack();
const heroi5 = new Hero("Jack", 40, "Pirata");
heroi5.attack();

