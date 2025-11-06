function verificarsenha(){

let senha1 = document.getElementById("senha1").value

let senha2 = document.getElementById("senha2").value

let mensagem = document.getElementById("mensagem")

if(senha1 === "" || senha2 === ""){
    mensagem.innerText = "Preencha as duas senhas"
    mensagem.style.color ="red"
}
else if(senha1 === senha2){
    mensagem.innerText = "Cadastro concluido"
    mensagem.style.color ="green"
}
else{
    mensagem.innerText = "Senha incorreta"
    mensagem.style.color ="red"

}
}
