class heroi{
constructor(nome, idade, tipo){
    this.nome = nome
    this.idade = idade
    this.tipo = tipo
}
escrever(){
    let ataque = "";
    if (this.tipo === "Guerreiro"){
        ataque = "espada"
    } else if (this.tipo === "Mago") {
        ataque = "magia"
    } else if (this.tipo === "Monge"){
        ataque = "artes marciais"
    } else if (this.tipo === "Ninja"){
        ataque = "shuriken"
    }

    console.log(`O ${this.tipo} atacou usando ${ataque}`)
}
}

let heroi1 = new heroi("Astrid", 18, "Guerreiro")
heroi1.escrever()
let heroi2 = new heroi("Aetemis", 30, "Mago")
heroi2.escrever()
let heroi3 = new heroi("Sereno", 45, "Monge")
heroi3.escrever()
let heroi4 = new heroi("Kage", 25, "Ninja")
heroi4.escrever()