const contenedor = document.getElementById("contenedor-servicios");

const buscador = document.getElementById("buscar");

let servicios = [];

/* CARGAR JSON */

fetch("servicios.json")

.then(response => response.json())

.then(data => {

    servicios = data;

    mostrarServicios(servicios);

});

/* MOSTRAR CARDS */

function mostrarServicios(lista){

    contenedor.innerHTML = "";

    lista.forEach(servicio => {

        contenedor.innerHTML += `

        <div class="card">

            <img src="${servicio.imagen}" alt="">

            <div class="card-content">

                <span class="categoria">

                    ${servicio.categoria}

                </span>

                <h3>

                    ${servicio.nombre}

                </h3>

                <p>

                    ${servicio.descripcion}

                </p>

                <p>

                    <strong>Responsable:</strong>
                    ${servicio.responsable}

                </p>

                <button onclick="verDetalle(${servicio.id})">

                    Ver detalle

                </button>

            </div>

        </div>

        `;

    });

}

/* BUSCADOR */

buscador.addEventListener("input", () => {

    const texto = buscador.value.toLowerCase();

    const filtrados = servicios.filter(servicio =>

        servicio.nombre.toLowerCase().includes(texto) ||

        servicio.categoria.toLowerCase().includes(texto) ||

        servicio.responsable.toLowerCase().includes(texto)

    );

    mostrarServicios(filtrados);

});

/* DETALLE */

function verDetalle(id){

    const servicio = servicios.find(s => s.id === id);

    localStorage.setItem(
        "servicioDetalle",
        JSON.stringify(servicio)
    );

    window.location.href = "detalle.html";
}