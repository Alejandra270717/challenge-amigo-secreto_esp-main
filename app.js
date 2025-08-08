let listaAmigos = []
let listaAmigosUil = document.getElementById("listaAmigos")

function agregarAmigo() {
    const input = document.getElementById("amigo")
    const nombre = input.value.trim()
    if (nombre === "") {
        alert('Por favor, digite un nombre')
        return
    } 
    if (listaAmigos.includes(nombre)) {
        alert('El nombre ya esta en la lista')
        return
    }

    listaAmigos.push(nombre)
    input.value = ''
    mostrarLista()
}

 function mostrarLista() {
    listaAmigosUil.innerHTML = ''
    listaAmigos.forEach((nombre) => {
        const li = document.createElement('li')
        li.textContent = nombre
        listaAmigosUil.appendChild(li)
    })
 } 

 function sortearAmigo() {
    if (listaAmigos.length === 0) {
        alert('No hay amigos por sortear')
        return
    }

    const indiceGanador = Math.floor(Math.random() * listaAmigos.length) 
    const ganador = listaAmigos[indiceGanador]

    const resultadoUl = document.getElementById('resultado')
    resultadoUl.innerHTML = ''

    const li = document.createElement('li')
    li.textContent = `El ganador es: ${ganador}`
    resultadoUl.appendChild(li)
 }