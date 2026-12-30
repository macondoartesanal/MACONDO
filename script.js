
const productos = [
  {
    nombre: "Bisutería artesanal",
    categoria: "artesania",
    descripcion: "Collares, pulseras y accesorios elaborados artesanalmente.",
    imagen: "https://i.postimg.cc/rwBs8HgH/MACONDO-1.avif"
  },
  {
    nombre: "Artesanías en cerámica",
    categoria: "artesania",
    descripcion: "Piezas artesanales para apreciar la creatividad local.",
    imagen: "https://i.postimg.cc/SxMQtrqV/MACONDO-2.avif"
  },
  {
    nombre: "Adornos decorativos",
    categoria: "decoracion",
    descripcion: "Artículos decorativos para el hogar.",
    imagen: "https://i.postimg.cc/Rhh411X6/MACONDO-3.jpg"
  },
  {
    nombre: "Bolsos artesanales",
    categoria: "accesorios",
    descripcion: "Bolsos y accesorios de elaboración artesanal.",
    imagen: "https://i.postimg.cc/rsHcfdPb/MACONDO-4.jpg"
  },
  {
    nombre: "Sombreros",
    categoria: "accesorios",
    descripcion: "Accesorios para complementar la vestimenta playera.",
    imagen: "https://i.postimg.cc/NfyQ54Kz/MACONDO-5.jpg"
  },
  {
    nombre: "Artesanías en madera",
    categoria: "decoracion",
    descripcion: "Creaciones artesanales elaboradas en madera.",
    imagen: "https://i.postimg.cc/9MnFnN41/MACONDO-6.jpg"
  },
  {
    nombre: "Prendas tejidas",
    categoria: "artesania",
    descripcion: "Textiles y prendas de elaboración artesanal.",
    imagen: "https://i.postimg.cc/PJvrszYj/MACONDO-7.jpg"
  },
  {
    nombre: "Trajes de baño",
    categoria: "accesorios",
    descripcion: "Prendas playeras con detalles decorativos.",
    imagen: "https://i.postimg.cc/HjGWpc9t/MACONDO-8.jpg"
  }
];

const contenedor = document.getElementById("productos");
const buscador = document.getElementById("buscar");
const filtro = document.getElementById("categoria");
const botonLimpiar = document.getElementById("limpiar");

function mostrarProductos() {
  const texto = buscador.value.toLowerCase();
  const categoria = filtro.value;

  const resultados = productos.filter(producto => {
    const coincideNombre = producto.nombre.toLowerCase().includes(texto);
    const coincideCategoria =
      categoria === "todos" || producto.categoria === categoria;

    return coincideNombre && coincideCategoria;
  });

  contenedor.innerHTML = "";

  if (resultados.length === 0) {
    contenedor.innerHTML = "<p>No se encontraron productos.</p>";
    return;
  }

  resultados.forEach(producto => {
    contenedor.innerHTML += `
      <article class="producto">
        <div class="foto">
          <img src="${producto.imagen}" alt="${producto.nombre}">
        </div>
        <h3>${producto.nombre}</h3>
        <p>${producto.descripcion}</p>
      </article>
    `;
  });
}

buscador.addEventListener("input", mostrarProductos);
filtro.addEventListener("change", mostrarProductos);
botonLimpiar.addEventListener("click", () => {
  buscador.value = "";
  filtro.value = "todos";
  mostrarProductos();
});

mostrarProductos();

// COMPARTIR PÁGINA

const botonCompartir = document.getElementById("compartirPagina");

botonCompartir.addEventListener("click", async () => {
  const enlace = window.location.href;

  if (navigator.share) {
    try {
      await navigator.share({
        title: "Mercado Artesanal Macondo",
        text: "Conoce nuestro mercado artesanal en Salinas.",
        url: enlace
      });
    } catch (error) {
      console.log("No se pudo compartir.");
    }
  } else {
    try {
      await navigator.clipboard.writeText(enlace);
      alert("¡Enlace copiado! Ya puedes compartirlo.");
    } catch (error) {
      prompt("Copia este enlace para compartir:", enlace);
    }
  }
});
// AMPLIAR FOTOGRAFÍAS DE LA GALERÍA

const fotosGaleria = document.querySelectorAll(".galeria-grid img");

fotosGaleria.forEach(foto => {
  foto.addEventListener("click", () => {
    const ventana = document.createElement("div");

    ventana.className = "visor-fotografia";

    ventana.innerHTML = `
      <span class="cerrar-visor">&times;</span>
      <img src="${foto.src}" alt="${foto.alt}">
    `;

    document.body.appendChild(ventana);

    ventana.addEventListener("click", () => {
      ventana.remove();
    });
  });
});
