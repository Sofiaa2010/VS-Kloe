const login = document.getElementById("login")
const usuario = document.getElementById("usuario")
const senha = document.getElementById("senha")

login.addEventListener('submit', function(event) {
    event.preventDefault()
    const nomeUsuario = usuario.value
    const senhaUsuario = senha.value

    if (nomeUsuario === "admin" && senhaUsuario === "1234"){
        window.location.href = "paginas/sucesso.html"
    }else{
        window.location.href = "paginas/erro.html"
    }

})