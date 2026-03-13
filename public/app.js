const btnCargar = document.getElementById('btnCargar');
const mensaje = document.getElementById('mensaje');
const listaProductos = document.getElementById('listaProductos');
const buscador = document.getElementById('buscador');
const loader = document.getElementById('loader');
const sinResultados = document.getElementById('sinResultados');

btnCargar.addEventListener('click', cargarProductos);

async function cargarProductos() {
  mensaje.textContent = 'Cargando productos...';
  listaProductos.innerHTML = '';

  loader.classList.remove('oculto');
  try {
    const respuesta = await fetch('/api/productos');

    if (!respuesta.ok) {
      throw new Error('No se pudo obtener la información');
    }

    const productos = await respuesta.json();

    mensaje.textContent = 'Productos cargados correctamente';
    loader.classList.add('oculto');

    productos.forEach(producto => {
      const tarjeta = document.createElement('div');
      tarjeta.classList.add('tarjeta');

      tarjeta.innerHTML = `
        <h3>${producto.nombre}</h3>
        <p><strong>Precio:</strong> $${producto.precio}</p>
        <p><strong>Categoría:</strong> ${producto.categoria}</p>
      `;

      listaProductos.appendChild(tarjeta);
    });

  } catch (error) {
    mensaje.textContent = 'Error al cargar los productos';
    loader.classList.add('oculto');
    console.error(error);
  }
}

buscador.addEventListener('input', function () {

  const texto = buscador.value.toLowerCase();
  const tarjetas = document.querySelectorAll('.tarjeta');

  let coincidencias = 0;

  tarjetas.forEach(function(tarjeta){

    if(tarjeta.textContent.toLowerCase().includes(texto)){
      tarjeta.style.display = 'block';
      coincidencias++;
    }else{
      tarjeta.style.display = 'none';
    }

  });

  if(coincidencias === 0){
    sinResultados.classList.remove('oculto');
  }else{
    sinResultados.classList.add('oculto');
  }

});