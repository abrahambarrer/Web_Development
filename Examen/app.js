url = "https://jsonplaceholder.typicode.com/todos?_limit=3";

const data = async () => {
    try {
        const res = await fetch(url).then(res => res.json);
        if (res.ok) {
            console.log(res);
        }
    } catch (e) {
        console.log("Error: " + e);
    }
}

const nuevo = data();
console.log(nuevo)


const boton = document.getElementById("enviar");

const agregarElemento = () => {
    const entrada = document.getElementById("entrada");
    const lista = document.getElementById("lista-servicios");
    const nuevoElemento = document.createElement("li");
    nuevoElemento.textContent = entrada.value;
    lista.appendChild(nuevoElemento);

}

boton.addEventListener('click', agregarElemento);

