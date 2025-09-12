var setaDireita = window.document.getElementById("seta-direita")
var leonardo = window.document.getElementById("Leonardo")
var samanta = window.document.getElementById("Samanta")
var bruna = window.document.getElementById("Bruna")
var setaEsquerda = window.document.getElementById("seta-esquerda")

function RolarParaDireita() {
    Leonardo.style = "display:none"
    Bruna.style = "display:flex"
    setaDireita.style = "display:none"
    setaEsquerda.style = "display:flex;margin-top:55px"
    }

     function RolarParaEsquerda() { 
        Leonardo.style = "display:flex"
        Bruna.style = "display:none"
        setaDireita.style = "display:flex;margin-top:55px"
        setaEsquerda.style = "display:none"
    }

    