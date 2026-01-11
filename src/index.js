class Hero {
  constructor(name, age, type) {
    this.name = name;
    this.age = age;
    this.type = type;
  }

  attack() {
    const attacks = {
        Mago: "Magia",
        Guerreiro: "Espada",
        Monge: "Artes Marciais",
        Ninja: "Shuriken",
    };

    const attack = attacks[this.type];

    if (!attack) {
      console.log("Tipo de herói desconhecido!");
      return;
    }

    console.log(`O ${this.type} atacou usando ${attack}!`);
  }
}

const heroes = [
    new Hero("Arthas", 30, "Guerreiro"),
    new Hero("Jaina", 28, "Mago"),
    new Hero("Lee", 25, "Monge"),
    new Hero("Naruto", 22, "Ninja"),
    new Hero("Jack", 40, "Pirata")
];

heroes.forEach(hero => hero.attack());
