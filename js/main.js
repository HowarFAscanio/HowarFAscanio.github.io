// Sobre nosotros efecto de animacion en el titulo y subtitulo mas card nombre
// Este código se encarga de animar el texto de los elementos con las clases "card__name" y "banner__title" al entrar en el viewport,
// utilizando IntersectionObserver para detectar la visibilidad de los elementos 
// aplicando un efecto de animación letra por letra como mauina de escribir.

// Selecciona todos los elementos con las clases "card__name" y "banner__title"
const boxes = document.querySelectorAll('.card__name, .banner__title');
// Verifica que existan elementos antes de crear el observer
if (boxes.length > 0) {
  // Callback que se ejecuta cuando los elementos entran o salen del viewport
  const observerTexto = new IntersectionObserver((entries) => {
    // Recorre cada entrada del observer
    entries.forEach(entry => {
      // Si el elemento no está en el viewport, no hace nada
      if (!entry.isIntersecting) return;

      // Obtiene el texto del elemento y lo limpia para preparar la animación
      const box = entry.target;
      // Guarda el texto original antes de limpiarlo
      const text = box.textContent;
      // Limpia el texto para preparar la animación
      box.textContent = '';

      text.split('').forEach((char, index) => {
        // Crea un elemento span para cada letra llamado mediante css el span
        const span = document.createElement('span');
        // Asigna el texto de la letra al span
        span.textContent = char;
        // Aplica un retraso de animación basado en el índice de la letra para crear el efecto de máquina de escribir
        span.style.animationDelay = `${index * 0.3}s`;
        // Agrega el span al elemento original para mostrar la letra con la animación
        box.appendChild(span);
      });
      // Observa cada elemento para detectar cuando entra en el viewport
      observerTexto.unobserve(box);
    });
  }, {
    // El porcentaje del elemento que debe estar visible para activar la animación
    threshold: 0.35
  });

  // Observa cada elemento para detectar cuando entra en el viewport
  boxes.forEach(box => observerTexto.observe(box)); 
}

// Animación que hace que salga una linea y cresca desde la mitad de la pantalla en la seccion de destinos, destacados y excursiones
// Este código se encarga de agregar la clase "destinos__linea--activa" 
//  cada elemento con la clase "destinos__linea" cuando este entra en el viewport
//  eliminarla cuando sale del viewport, utilizando IntersectionObserver para detectar la visibilidad de los elementos

// Espera a que el DOM esté completamente cargado antes de ejecutar el código
document.addEventListener("DOMContentLoaded", () => {
  // Selecciona todos los elementos con la clase "destinos__linea"
  const lineas = document.querySelectorAll('.destinos__linea');

  // Verifica que existan elementos antes de crear el observer
  if (lineas.length === 0) return;
  // Callback que se ejecuta cuando los elementos entran o salen del viewport
  const observer = new IntersectionObserver((entries) => {
    // Recorre cada entrada del observer
    entries.forEach(entry => {
      if (entry.isIntersecting) { // Si el elemento está en el viewport, agrega la clase para activar la animación
        entry.target.classList.add('destinos__linea--activa'); // Agrega la clase para activar la animación
      } else {
        entry.target.classList.remove('destinos__linea--activa'); // Elimina la clase para desactivar la animación cuando el elemento sale del viewport
      }
    });
  }, {
    threshold: 0.5
  });

  lineas.forEach(linea => observer.observe(linea));
});



// Efecto de color a las extrellas que estan en el nivel de dificultad en las tarjetas de las excursiones
// Este código se encarga de mostrar las estrellas llenas y vacías en función del nivel de dificultad de cada excursión,
//  el nivel de dificultad se obtiene del atributo data-rating de cada contenedor de estrellas, 
//  y se actualiza el contenido HTML de cada contenedor para mostrar las estrellas correspondientes.

// Espera a que el DOM esté completamente cargado antes de ejecutar el código
document.addEventListener("DOMContentLoaded", () => {
  // Selecciona todos los contenedores de estrellas
  const contenedoresEstrellas = document.querySelectorAll(".estrellas");

  contenedoresEstrellas.forEach(contenedor => {
    // Obtiene el nivel de dificultad del atributo data-rating
    const rating = parseInt(contenedor.getAttribute("data-rating"), 10) || 0;
    // Número máximo de estrellas
    const maxEstrellas = 5;
    // Variable para almacenar el HTML de las estrellas
    let estrellasHTML = "";

    // Bucle para generar las estrellas llenas y vacías según el nivel de dificultad
    for (let i = 1; i <= maxEstrellas; i++) {
      // Si el índice es menor o igual al rating, se muestra una estrella llena
      if (i <= rating) {
        // Estrella llena para cada nivel de dificultad alcanzado
        estrellasHTML += `<span class="estrella--llena">★</span>`;
      } else {
        // Estrella vacía para los niveles de dificultad no alcanzados
        estrellasHTML += `<span class="estrella--vacia">★</span>`;
      }
    }
    // Actualiza el contenido HTML del contenedor con las estrellas generadas
    contenedor.innerHTML = estrellasHTML;
  });
});


// Slide en index
let slideIndex = 1;

document.addEventListener("DOMContentLoaded", () => {
  const slides = document.getElementsByClassName("slides__principal"); //
  if (slides.length > 0) {
    showSlides(slideIndex);
  }
});

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("slides__principal");
  let dots = document.getElementsByClassName("dot");
  if (slides.length === 0 || dots.length === 0) return;
  if (n > slides.length) { slideIndex = 1; }
  if (n < 1) { slideIndex = slides.length; }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
}

// Galería de destinos - Lightbox de imágenes 
// Este código se encarga de mostrar una imagen en un lightbox al hacer click en una imagen de las tarjetas de destinos, 
//  permite cerrar el lightbox haciendo click en el fondo, el botón de cerrar o presionando la tecla Escape.
// Selecciona todas las imágenes dentro de las tarjetas de destinos
const imgs = document.querySelectorAll('.destinos__card img');

// Selecciona el contenedor del lightbox 
const lightbox = document.getElementById('lightbox');

// Selecciona la imagen dentro del lightbox
const lightboxImg = document.getElementById('lightbox-image');

// Selecciona el fondo del lightbox
const backdrop = document.getElementById('lightbox-backdrop');

// Selecciona el botón de cerrar del lightbox
const closeBtn = document.getElementById('lightbox-close');
// Verifica que los elementos existan antes de agregar los eventlisteners
if (lightbox && lightboxImg && backdrop && closeBtn) {
  imgs.forEach(img => {
    // Agrega un evento de click a cada imagen de las tarjetas de destinos
    img.addEventListener('click', (e) => {
      e.stopPropagation();
      lightboxImg.src = e.target.src;
      lightboxImg.alt = e.target.alt;
      lightbox.classList.add('active');
      lightboxImg.classList.toggle('activeimg');
    });
  });

  // Agrega eventos de click al fondo y al botón de cerrar para cerrar el lightbox
  [backdrop, closeBtn].forEach(element => { //
    element.addEventListener('click', () => {
      lightbox.classList.remove('active');
      lightboxImg.classList.toggle('activeimg');
    });
  });

  // Agrega un evento de click al contenedor del lightbox para cerrar el lightbox al hacer click en el fondo
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
      lightboxImg.classList.toggle('activeimg');
    }
  });

  // Agrega un evento de teclado para cerrar el lightbox al presionar la tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      lightbox.classList.remove('active');
      lightboxImg.classList.toggle('activeimg');
    }
  });
}



// SUMATORIA DE PRECIOS EN RESERVAS
document.addEventListener('DOMContentLoaded', () => {
  // seleccionamos el id del select para agregar el evento y recalcular el total cuando se seleccione un tour diferente
  const tourSelect = document.getElementById('tour');
  // seleccionamos el id para agregar el evento y recalcular el total cuando cambie el numero de niños o adultos
  const ninosInput = document.getElementById('ninos');
  const adultosInput = document.getElementById('adultos');
  // seleccionamos el id del input para mostrar el total calculado
  const totalInput = document.getElementById('total');

  // Precios base para cada tour
  const preciosTours = {
    'salto-angel': 1200,
    'orinoco': 350,
    'canaima': 900,
    'llanos': 350,
    'paria': 150,
    'cascada-vino': 50,
    'la-olla': 50,
    'cayos': 120,
    'senderismo': 45,
  };
  // Función para calcular el total basado en el tour seleccionado y el número de adultos y niños
  const calcularTotal = () => {
    // tour seleccionado
    const tourSeleccionado = tourSelect.value;
    // número de adultos, si el campo está vacío o no es un número, se considera 0
    const numAdultos = parseInt(adultosInput.value) || 0;
    // Verifica que se haya seleccionado un tour y que exista un precio para ese tour
    const numNinos = parseInt(ninosInput.value) || 0;

    // Verifica que se haya seleccionado un tour y que exista un precio para ese tour
    if (tourSeleccionado && preciosTours[tourSeleccionado]) {
      // Precio base del tour seleccionado
      const precioBase = preciosTours[tourSeleccionado];
      // Precio base del tour seleccionado
      const total = (numAdultos * precioBase) + (numNinos * (precioBase * 0.5));
      // Formatea el total a dos decimales
      totalInput.value = `$${total.toFixed(2)}`;
      // Si no se ha seleccionado un tour o no hay precio definido, muestra $0.00 como por defecto
    } else {
      totalInput.value = "$0.00";
    }
  };
  // Me dio un error en el addEventListener, lo cambie metiendolo en un if por errores vistos en clases.
  // Verifica que el elemento exista antes de agregar el event listener
  if (tourSelect) {
    // Agrega el evento de cambio al select de tours para recalcular el total cuando se seleccione un tour diferente
    tourSelect.addEventListener('change', calcularTotal);
  }
  if (adultosInput) { // Verifica que el elemento exista antes de agregar el event listener
    // Agrega el evento de entrada al campo de adultos para recalcular el total cuando se cambie el número de adultos
    adultosInput.addEventListener('input', calcularTotal);
  }
  // Verifica que el elemento exista antes de agregar el event listener
  if (ninosInput) {
    // Agrega el evento de entrada al campo de niños para recalcular el total cuando se cambie el número de niños
    ninosInput.addEventListener('input', calcularTotal);
  }
});

// VIDEOS AUTOPLAY AL PASAR EL MAUSE 
// Este código se encarga de reproducir el video al pasar el mouse por encima de la tarjeta y pausar el video al quitar el mouse, 
// ademas de reiniciar el video para que vuelva a empezar desde el principio cada vez que se reproduzca.
const videoCards = document.querySelectorAll('.videos__card'); // Selecciona todas las card de videos

videoCards.forEach(card => { // bucle que recorre cada a card video
  // Selecciona el video dentro de cada card
  const video = card.querySelector('.videos__video');
  // Evento que se activa al pasar el mouse por encima de la card
  card.addEventListener('mouseenter', () => {
    // Reproduce el video al pasar el mouse por encima de la card
    video.play();
  });

  // Evento que se activa al quitar el mouse de la card
  card.addEventListener('mouseleave', () => {
    // Pausa el video al quitar el mouse de la card
    video.pause();
    // Reinicia el video para que vuelva a empezar desde el principio cada vez que se reproduzca
    video.currentTime = 0;
  });
});


// Efecto de cargar contenido en contacto al hacer click en el boton de contacto
// Este fue visto en clase y se le agrego un efecto de fade-in para que se vea mas fluida la carga del contenido,
// ademas de hacer scroll hacia el contenedor despues de cargar el contenido para que el usuario pueda verlo sin tener que hacer scroll manualmente.

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".form__button");
  const contenedor = document.querySelector("#contenedorflot");

  if (!buttons.length || !contenedor) return;

  function handlerClickButton(e) {
    e.preventDefault();

    const page = e.currentTarget?.dataset?.page;
    if (!page) return;

    if (contenedor.dataset.activePage === page && contenedor.classList.contains("activo")) {
      // Elimina la clase para ocultar el contenedor y la clase de animación
      contenedor.classList.remove("activo", "fade-in");

      // Limpia el contenido del contenedor
      contenedor.innerHTML = "";

      contenedor.dataset.activePage = "";
      return;
    }
    // Guarda la página activa en un atributo data para cuando se llame a la accion
    contenedor.dataset.activePage = page;
    // Agrega la clase para mostrar el contenedor
    contenedor.classList.add("activo");
    // Agrega la clase de animación para el efecto de fade-in
    contenedor.classList.add("fade-in");
    fetch(page)
      .then(data => data.text())
      .then(text => {
        setTimeout(() => {
          contenedor.innerHTML = text;
          // Elimina la clase de animación después de cargar el contenido
          contenedor.classList.remove("fade-in");

          // Hacemos el scroll después de inyectar el contenido para asegurar que ya exista en el DOM
          const destinoScroll = contenedor.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({
            top: destinoScroll,
            behavior: "smooth"
          });
          // Duración del efecto de fade-in (600ms) para que el contenido se cargue después de la animación
        }, 600);
      })
      .catch(() => {
        // Elimina la clase de animación en caso de error
        contenedor.classList.remove("fade-in");
        contenedor.innerHTML = "<p>Error al cargar el contenido. Por favor, inténtalo de nuevo.</p>";
      });
  }

  buttons.forEach(button => {
    // Agrega el evento click a cada botón
    button.addEventListener("click", handlerClickButton);
  });
});




// Clase "active"

// Este código se encarga de agregar la clase "active" al enlace del menú de navegación que esta en la página actual
const currentPath = window.location.pathname;
// Extrae el nombre del archivo de la ruta, o "index.html" si la ruta termina con "/"
const currentPage = currentPath.split("/").pop() || "index.html";
// Selecciona todos los enlaces dentro del elemento <nav>
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
  // Obtiene el valor del atributo href, eliminando cualquier fragmento o parámetro de consulta
  const rawHref = (link.getAttribute("href") || "").split("#")[0].split("?")[0];

  // Extrae el nombre del archivo de la ruta, o "index.html" si la ruta termina con "/"
  const hrefPage = rawHref.split("/").pop() || "index.html, destimo.html, reservas.html";
  // Compara el nombre del archivo con la página actual
  if (hrefPage === currentPage) {
    // Agrega la clase "active" al enlace si coincide con la página actual
    link.classList.add("active");
  } else {
    // Elimina la clase "active" si no coincide
    link.classList.remove("active");
  }
});
