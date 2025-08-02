document.getElementById("cargarDatos").addEventListener("click", () => {
    const url = 'https://ghibliapi.vercel.app/films';
    const contenedor = document.getElementById('datosCards');

    fetch(url)
        .then(respuesta => {
      console.log("Respuesta cruda:", respuesta);
      return respuesta.json();
    })
    .then(peliculas => {
      contenedor.innerHTML = ''; // Limpiar contenido anterior

      // Mostrar solo las primeras 10 películas
      peliculas.slice(0, 10).forEach(pelicula => {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
          <h2>${pelicula.title}</h2>
          <p><strong>Director:</strong> ${pelicula.director}</p>
          <p><strong>Año:</strong> ${pelicula.release_date}</p>
          <p>${pelicula.description.substring(0, 150)}...</p>
        `;

        contenedor.appendChild(card);
      });
    })

        .catch(error => {
      contenedor.innerHTML = `<p>Error al cargar los datos</p>`;
      console.error('Hubo un error:', error);
    });
});
