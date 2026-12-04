// 1. Base de datos inicial (6 inventos inútiles + contador de votos)
const inventosIniciales = [
    {
        id: 1,
        nombre: "Rebanador de Plátanos",
        imagen: "https://i.pinimg.com/736x/07/f5/dd/07f5dd84a04ccfdd9c05ff20f53ab73b.jpg",
        descripcion: "Se creó para cortar plátanos más rápido. Como tomar sopa con tenedor, gran invento, crack.",
        inutilidad: 95,
        votos: 42
    },
    {
        id: 2,
        nombre: "Snuggie - Manta con Mangas",
        imagen: "https://i.pinimg.com/736x/59/17/b7/5917b7885b69a714e034a4c6d3668465.jpg",
        descripcion: "Para no tener frío mientras usas las manos. Básicamente una bata al revés, no sé quién lo necesita pero boeeeee.",
        inutilidad: 88,
        votos: 29
    },
    {
        id: 3,
        nombre: "Piedra Mascota (Pet Rock)",
        imagen: "https://i.pinimg.com/736x/64/a8/83/64a883de713c448a7a3a85b9c8ff841a.jpg",
        descripcion: "Una piedra que vendieron como mascota en los años 70. Básicamente igual de inútil que un jugador de LOL.",
        inutilidad: 99,
        votos: 108
    },
    {
        id: 4,
        nombre: "Calentador de Taza USB",
        imagen: "https://i.pinimg.com/736x/cb/db/8e/cbdb8eb1db569fd60cd332b57bcff320.jpg",
        descripcion: "Para mantener caliente tu café conectado a la computadora, porque claramente tu vida es tan dura que no puedes ir a la cocina.",
        inutilidad: 70,
        votos: 19
    },
    {
        id: 5,
        nombre: "Paraguas para Zapatos",
        imagen: "https://i.pinimg.com/736x/d3/36/a8/d336a812f131937383dc2d9e44cf13ae.jpg",
        descripcion: "Mini paraguas que se sujetan al empeine para que tus tenis no se mojen. Porque claramente caminar con dignidad estaba sobrevalorado.",
        inutilidad: 93,
        votos: 54
    },
    {
        id: 6,
        nombre: "Tenedor Enrollador Eléctrico",
        imagen: "https://i.pinimg.com/236x/0d/d0/f9/0dd0f9af9734e24dcce020cb2c9a392e.jpg",
        descripcion: "Un tenedor con motor que enrolla espaguetis por ti. Ideal si tu muñeca sufrió una tragedia y ya no puedes girar la mano.",
        inutilidad: 82,
        votos: 33
    }
];

// Cargar desde localStorage o usar los iniciales
let inventos = JSON.parse(localStorage.getItem("museo_inventos")) || inventosIniciales;
let filtroActual = "todos";
let textoBusqueda = "";

// Referencias del DOM
const grid = document.getElementById("grid-inventos");
const contadorInventos = document.getElementById("contador-inventos");
const sinResultados = document.getElementById("sin-resultados");
const buscador = document.getElementById("buscador");
const botonesFiltro = document.querySelectorAll(".filtro-btn");
const modal = document.getElementById("modal-invento");
const formInvento = document.getElementById("form-invento");
const rangoInutilidad = document.getElementById("inutilidad");
const valorRango = document.getElementById("valor-rango");
const toast = document.getElementById("toast");

// Guardar cambios en el navegador
function guardarDatos() {
    localStorage.setItem("museo_inventos", JSON.stringify(inventos));
}

// Mostrar notificación breve
function mostrarToast(mensaje) {
    toast.textContent = mensaje;
    toast.classList.remove("oculto");
    setTimeout(() => {
        toast.classList.add("oculto");
    }, 3000);
}

// Renderizar tarjetas en pantalla
function renderizarInventos() {
    contadorInventos.textContent = inventos.length;

    const filtrados = inventos.filter((item) => {
        const coincideTexto =
            item.nombre.toLowerCase().includes(textoBusqueda) ||
            item.descripcion.toLowerCase().includes(textoBusqueda);

        if (!coincideTexto) return false;
        if (filtroActual === "legendario") return item.inutilidad >= 90;
        if (filtroActual === "moderado") return item.inutilidad < 90;
        return true;
    });

    grid.innerHTML = "";

    if (filtrados.length === 0) {
        sinResultados.classList.remove("oculto");
        return;
    }

    sinResultados.classList.add("oculto");

    filtrados.forEach((item) => {
        const card = document.createElement("article");
        card.className = "card";
        card.dataset.id = item.id;

        card.innerHTML = `
            <div>
                <div class="card-img-wrapper">
                    <img src="${item.imagen}" alt="${item.nombre}" onerror="this.src='https://placehold.co/600x450/1e293b/ffffff?text=Invento+Inutil'">
                </div>
                <div class="card-body">
                    <h3>${item.nombre}</h3>
                    <p>${item.descripcion}</p>
                </div>
            </div>

            <div class="card-footer">
                <div class="meter-header">
                    <span>Inutilidad</span>
                    <span>${item.inutilidad}%</span>
                </div>
                <div class="meter-bar">
                    <div class="meter-fill" style="width: ${item.inutilidad}%"></div>
                </div>
                <button class="btn-voto" onclick="votarInvento(${item.id})">
                    🤦‍♂️ Confirmar inutilidad (${item.votos})
                </button>
            </div>
        `;

        grid.appendChild(card);
    });
}

// Función para votar por un invento
window.votarInvento = function (id) {
    const invento = inventos.find((item) => item.id === id);
    if (invento) {
        invento.votos += 1;
        guardarDatos();
        renderizarInventos();
        mostrarToast(`¡Voto registrado para "${invento.nombre}"!`);
    }
};

// Eventos de búsqueda y filtros
buscador.addEventListener("input", (e) => {
    textoBusqueda = e.target.value.toLowerCase().trim();
    renderizarInventos();
});

botonesFiltro.forEach((btn) => {
    btn.addEventListener("click", () => {
        botonesFiltro.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        filtroActual = btn.dataset.filtro;
        renderizarInventos();
    });
});

// Invento al azar
document.getElementById("btn-aleatorio").addEventListener("click", () => {
    const tarjetas = document.querySelectorAll(".card");
    if (tarjetas.length === 0) return;

    tarjetas.forEach((t) => t.classList.remove("destacada"));
    const elegida = tarjetas[Math.floor(Math.random() * tarjetas.length)];
    elegida.classList.add("destacada");
    elegida.scrollIntoView({ behavior: "smooth", block: "center" });
    mostrarToast("🎲 ¡El museo ha elegido esta joya!");
});

// Control del Modal (Abrir / Cerrar)
function abrirModal() {
    modal.classList.remove("oculto");
}

function cerrarModal() {
    modal.classList.add("oculto");
}

document.getElementById("btn-abrir-modal").addEventListener("click", abrirModal);
document.getElementById("btn-abrir-modal-2").addEventListener("click", abrirModal);
document.getElementById("btn-cerrar-modal").addEventListener("click", cerrarModal);

modal.addEventListener("click", (e) => {
    if (e.target === modal) cerrarModal();
});

// Actualizar porcentaje en vivo dentro del formulario
rangoInutilidad.addEventListener("input", (e) => {
    valorRango.textContent = `${e.target.value}%`;
});

// Agregar nuevo invento
formInvento.addEventListener("submit", (e) => {
    e.preventDefault();

    const nuevoInvento = {
        id: Date.now(),
        nombre: document.getElementById("nombre").value.trim(),
        imagen: document.getElementById("imagen").value.trim() || "https://placehold.co/600x450/2563eb/ffffff?text=Nuevo+Invento",
        descripcion: document.getElementById("descripcion").value.trim(),
        inutilidad: Number(rangoInutilidad.value),
        votos: 1
    };

    inventos.unshift(nuevoInvento);
    guardarDatos();
    renderizarInventos();
    formInvento.reset();
    valorRango.textContent = "85%";
    cerrarModal();
    mostrarToast("🎉 ¡Invento agregado a la exhibición!");
});

// Modo Oscuro / Claro
const btnTema = document.getElementById("btn-tema");
btnTema.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const esOscuro = document.body.classList.contains("dark-mode");
    btnTema.textContent = esOscuro ? "☀️" : "🌙";
});

// Inicializar la galería al cargar
renderizarInventos();