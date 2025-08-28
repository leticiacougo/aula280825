//criando a classe
let nome;
let fone;

class fornecedor{

        //criando o contrutor
    constructor(nome="sem nome",fone="(00)00000-0000)"){
        //atributo=variavel
     this.nome=nome
    
    }

    //criando os setters
    setnome(nome){
        this.nome=nome
    }

    setnome(fone){
        this.fone=fone
    }

//criando getters
    getnome(){
     return this.nome
    }

    getfone(){
      return this.fone
    }

}

console.log("teste fornecedor");

const fornecedor = new fornecedor("tecidos e compania", "(11)91699-5262)"

