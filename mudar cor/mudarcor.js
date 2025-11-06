//mudar a cord do fundo

let mudou = false
function mudarcor(){
    if(mudou === false){
        document.body.style.backgroundColor = "black"
        mudou = true
    }
    else{
        document.body.style.backgroundColor = "white"
        mudou = false
    }
}