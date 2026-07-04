class Hero{
    constructor(nome , idade , tipo ){
        this.nome = nome
        this.idade = idade
        this.tipo = tipo
    
    }
    atacar(){
        let ataque = ""; 
        if (this.tipo === "Mago") {ataque = "Magia"}
        else if (this.tipo === "Ninja") {ataque = "Shuriken"}

        console.log(`O ${this.tipo} atacou usando ${ataque}`)
    }
}
    let heroi1 = new Hero("Dante" , 30 , "Mago")
    let heroi2 = new Hero("Oto" , 30 , "Ninja")

    heroi1.atacar();
    heroi2.atacar()