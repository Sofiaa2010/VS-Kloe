const textarea = document.getElementById("comentario")
const contador = document.getElementById('contador');
const textoContador = document.getElementById('texto-contador');

textarea.addEventListener('input', function() {
        const digitados = textarea.value.length;
        contador.textContent = digitados;

        if (digitados >= 140) {
            contador.style.color = "red";
            contador.style.fontWeight = "bold";
            textoContador.style.color = "red";

        }else{
            contador.style.color = "black";
            contador.style.fontWeight = "normal";
            textoContador.style.color = "black";
        }
    });


const botao = document.getElementById("surpresa")
const mensagem = document.getElementById("mensagem")
const efeitos = document.getElementById("efeitos")

botao.addEventListener("click", function(){
    mensagem.innerText = "Botão clicado com sucesso!"
    
    const icones = ["💗", "✨", "🎀", "⭐", "🦋", "💿"]
    for (const i of icones){
    const icone = document.createElement("span")
    icone.style.fontSize = "30px"
    icone.style.left = Math.random() * 100 + "%"
    icone.textContent = i
    efeitos.appendChild(icone)
    }
})
