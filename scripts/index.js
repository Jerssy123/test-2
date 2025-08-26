// Utilidad para mostrar solo una sección
function mostrarSeccion(id) {
  document.querySelectorAll('.container').forEach(div => div.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}

// INICIO
document.getElementById('btnIniciar').onclick = function() {
  mostrarSeccion('nivel-educativo');
};

// Selección de nivel educativo
document.querySelectorAll('.nivel-btn').forEach(btn => {
  btn.onclick = function() {
    if (btn.dataset.nivel === 'bachillerato') {
      mostrarSeccion('test-bachillerato');
      cargarPreguntasBachillerato();
    } else {
      mostrarSeccion('test-basica-superior');
      cargarPreguntasBasicaSuperior();
    }
  };
});

// ---------------------- TEST BACHILLERATO ----------------------
const preguntasBach = [
  { texto: "¿Te interesa el análisis de datos y la búsqueda de patrones y tendencias?", area: "informatica" },
  { texto: "¿Te interesa la tecnología y su aplicación en diferentes campos?", area: "informatica" },
  { texto: "¿Te interesa la precisión y la exactitud en el trabajo?", area: "contabilidad" },
  { texto: "¿Te interesa la resolución de problemas y la búsqueda de soluciones efectivas?", area: "informatica" },
  { texto: "¿Te interesa la investigación y el desarrollo de nuevas ideas y productos?", area: "ciencia" },
  { texto: "¿Te interesa la organización y la planificación de proyectos y tareas?", area: "contabilidad" },
  { texto: "¿Te interesa la colaboración y el trabajo en equipo para lograr objetivos comunes?", area: "contabilidad" },
  { texto: "¿Te interesa la mejora continua y la búsqueda de la excelencia en el trabajo?", area: "contabilidad" },
  { texto: "¿Te interesa la creación de soluciones innovadoras y creativas?", area: "informatica" },
  { texto: "¿Te interesa la aplicación de conocimientos y habilidades en diferentes contextos?", area: "ciencia" }
];

let respuestasBach = Array(preguntasBach.length).fill(null);

function cargarPreguntasBachillerato() {
  const form = document.getElementById('formulario');
  form.innerHTML = '';
  respuestasBach = Array(preguntasBach.length).fill(null);
  preguntasBach.forEach((p, index) => {
    const div = document.createElement("div");
    div.classList.add("pregunta");
    div.innerHTML = `
      <p>${p.texto}</p>
      <div class="opciones">
        <button type="button" onclick="seleccionarBach(${index}, 'Sí', this)">Sí</button>
        <button type="button" onclick="seleccionarBach(${index}, 'No', this)">No</button>
      </div>
    `;
    form.appendChild(div);
  });
}

window.seleccionarBach = function(index, respuesta, btn) {
  respuestasBach[index] = respuesta;
  // Marcar botón seleccionado visualmente (opcional)
  const botones = btn.parentElement.querySelectorAll("button");
  botones.forEach(b => b.classList.remove("seleccionado"));
  btn.classList.add("seleccionado");
};

document.getElementById("finalizar").onclick = function() {
  if (respuestasBach.includes(null)) {
    alert("Por favor responde todas las preguntas.");
    return;
  }
  // Calcular área
  const conteo = { informatica: 0, contabilidad: 0, ciencia: 0 };
  respuestasBach.forEach((r, i) => {
    if (r === "Sí") {
      conteo[preguntasBach[i].area]++;
    }
  });
  let area = Object.keys(conteo).reduce((a, b) => conteo[a] > conteo[b] ? a : b);
  mostrarResultadoBachillerato(area);
};

function mostrarResultadoBachillerato(area) {
  const areaTitulo = {
    informatica: "INFORMÁTICA 💻",
    contabilidad: "CONTABILIDAD 📊",
    ciencia: "CIENCIA 🧪"
  };
  document.getElementById("area").innerHTML = `
    <p class="titulo-area">Perteneces al área de ${areaTitulo[area]}</p>
    <p class="subtitulo-area">Elige una carrera que te interese:</p>
  `;
  // Mostrar carreras
  fetch("datos/universidades.json")
    .then(res => res.json())
    .then(data => {
      const carrerasUnicas = [];
      data.forEach(item => {
        if (item.area === area && item.carrera && !carrerasUnicas.includes(item.carrera)) {
          carrerasUnicas.push(item.carrera);
        }
      });
      const contenedorCarreras = document.getElementById("carreras");
      contenedorCarreras.innerHTML = "";
      carrerasUnicas.forEach(carrera => {
        const div = document.createElement("div");
        div.classList.add("carrera-box");
        div.textContent = carrera;
        div.onclick = () => mostrarDetalleCarrera(carrera, area);
        contenedorCarreras.appendChild(div);
      });
    });
  // Mostrar universidades (puedes personalizar esto)
  document.getElementById("universidades").innerHTML = `<p>Consulta las universidades recomendadas para tu área.</p>`;
  mostrarSeccion('resultado-bachillerato');
}

// ---------------------- TEST BASICA SUPERIOR ----------------------
const preguntasBS = [
  { texto: "¿Te gustaría trabajar con tecnología y desarrollar habilidades en programación?", area: "informatica" },
  { texto: "¿Te interesa la ciencia y la experimentación en laboratorios?", area: "ciencia" },
  { texto: "¿Te gustaría trabajar con números y analizar datos financieros?", area: "contabilidad" },
  { texto: "¿Te gusta la resolución de problemas y el pensamiento lógico?", area: "informatica" },
  { texto: "¿Te interesa la creación de contenido digital y la comunicación visual?", area: "informatica" },
  { texto: "¿Te gustaría trabajar en equipo y liderar proyectos?", area: "contabilidad" },
  { texto: "¿Te interesa la investigación y el análisis de datos científicos?", area: "ciencia" },
  { texto: "¿Te gustaría desarrollar habilidades en diseño gráfico y multimedia?", area: "informatica" },
  { texto: "¿Te interesa la gestión y la administración de recursos?", area: "contabilidad" },
  { texto: "¿Te gustaría trabajar en un entorno creativo y dinámico?", area: "informatica" }
];

let respuestasBS = Array(preguntasBS.length).fill(null);

function cargarPreguntasBasicaSuperior() {
  const form = document.getElementById('formulario-bs');
  form.innerHTML = '';
  respuestasBS = Array(preguntasBS.length).fill(null);
  preguntasBS.forEach((p, index) => {
    const div = document.createElement("div");
    div.classList.add("pregunta");
    div.innerHTML = `
      <p>${p.texto}</p>
      <div class="opciones">
        <button type="button" onclick="seleccionarBS(${index}, 'Sí', this)">Sí</button>
        <button type="button" onclick="seleccionarBS(${index}, 'No', this)">No</button>
      </div>
    `;
    form.appendChild(div);
  });
}

window.seleccionarBS = function(index, respuesta, btn) {
  respuestasBS[index] = respuesta;
  // Marcar botón seleccionado visualmente (opcional)
  const botones = btn.parentElement.querySelectorAll("button");
  botones.forEach(b => b.classList.remove("seleccionado"));
  btn.classList.add("seleccionado");
};

document.getElementById("finalizar-bs").onclick = function() {
  if (respuestasBS.includes(null)) {
    alert("Por favor responde todas las preguntas.");
    return;
  }
  // Calcular especialidad
  const conteo = { informatica: 0, contabilidad: 0, ciencia: 0 };
  respuestasBS.forEach((r, i) => {
    if (r === "Sí") {
      conteo[preguntasBS[i].area]++;
    }
  });
  let especialidad = Object.keys(conteo).reduce((a, b) => conteo[a] > conteo[b] ? a : b);
  mostrarResultadoBasicaSuperior(especialidad);
};

function mostrarResultadoBasicaSuperior(especialidad) {
  const info = {
    informatica: {
      nombre: "Informática 💻",
      descripcion: "¡Te encanta la tecnología! En Informática aprenderás sobre computadoras, programación y cómo crear soluciones digitales. Es ideal para quienes disfrutan resolver problemas y crear cosas nuevas usando la tecnología."
    },
    contabilidad: {
      nombre: "Contabilidad 📊",
      descripcion: "¡Eres organizado y detallista! En Contabilidad aprenderás a manejar cuentas, organizar recursos y ayudar a que las empresas funcionen mejor. Es perfecta para quienes disfrutan los números y el orden."
    },
    ciencia: {
      nombre: "Ciencias 🔬",
      descripcion: "¡Tienes curiosidad por descubrir el mundo! En Ciencias podrás investigar, experimentar y aprender cómo funcionan las cosas a tu alrededor. Es ideal para quienes aman explorar y hacer preguntas."
    }
  };
  document.getElementById("resultado-bs").innerText = info[especialidad].nombre;
  document.getElementById("descripcion-bs").innerText = info[especialidad].descripcion;
  // Guardar especialidad para mostrar carreras después
  document.getElementById("btn-carreras-bs").onclick = function() {
    mostrarCarrerasBasicaSuperior(especialidad);
  };
  mostrarSeccion('resultado-basica-superior');
}

function mostrarCarrerasBasicaSuperior(especialidad) {
  // Mostrar carreras según la especialidad
  fetch("datos/universidades.json")
    .then(res => res.json())
    .then(data => {
      const carrerasUnicas = [];
      data.forEach(item => {
        if (item.area === especialidad && item.carrera && !carrerasUnicas.includes(item.carrera)) {
          carrerasUnicas.push(item.carrera);
        }
      });
      document.getElementById('detalle-carrera-content').innerHTML = carrerasUnicas.length
        ? `<ul>${carrerasUnicas.map(c => `<li>${c}</li>`).join('')}</ul>`
        : "<p>No hay carreras registradas para esta especialidad.</p>";
      document.getElementById('titulo-carrera').textContent = 'Carreras recomendadas';
      mostrarSeccion('detalle-carrera');
    });
}

// ---------------------- NAVEGACIÓN GENERAL ----------------------
document.getElementById('btn-volver-inicio').onclick = function() {
  mostrarSeccion('inicio');
};
document.getElementById('btn-volver-carreras').onclick = function() {
  mostrarSeccion('resultado-basica-superior');
};

// Becas y admisión
document.getElementById('link-becas-admision').onclick = function(e) {
  e.preventDefault();
  mostrarSeccion('becas-admision');
};
document.getElementById('btn-becas').onclick = function() {
  mostrarSeccion('becas');
};
document.getElementById('btn-admision').onclick = function() {
  mostrarSeccion('admision');
};
document.getElementById('btn-volver-becas-admision').onclick = function() {
  mostrarSeccion('becas-admision');
};
document.getElementById('btn-volver-becas-admision2').onclick = function() {
  mostrarSeccion('becas-admision');
};

// ---------------------- DETALLE DE CARRERA ----------------------
function mostrarDetalleCarrera(carrera, area) {
  fetch("datos/universidades.json")
    .then(res => res.json())
    .then(data => {
      const resultados = data.filter(u => u.carrera === carrera && (!area || u.area === area));
      if (resultados.length === 0) {
        document.getElementById("detalle-carrera-content").innerHTML = "<p>No hay información disponible para esta carrera.</p>";
        document.getElementById("titulo-carrera").textContent = carrera;
        mostrarSeccion('detalle-carrera');
        return;
      }
      const mallaPromedio = resultados.find(u => u.malla)?.malla || null;
      const campoOcupacional = resultados[0].campo || "Información no disponible.";
      let html = `
        <div class="section">
          <strong>Campo ocupacional general:</strong> ${campoOcupacional}<br><br>
        </div>
      `;
      if (mallaPromedio) {
        if (Array.isArray(mallaPromedio)) {
          html += `
            <div class="section">
              <strong>Malla curricular promedio:</strong>
              <ul>${mallaPromedio.map(asignatura => `<li>${asignatura}</li>`).join('')}</ul>
            </div>
          `;
        } else {
          html += `
            <div class="section">
              <strong>Malla curricular promedio:</strong> ${mallaPromedio}
            </div>
          `;
        }
      }
      html += `
        <div class="section">
          <strong>Universidades que ofrecen esta carrera:</strong>
          <ul>
            ${resultados.map(u => `
              <li>
                <strong>${u.universidad || "Universidad no especificada"}</strong><br>
                Puntaje: <span class="puntaje">${u.puntaje || "(No disponible publicamente)"}</span><br>
              </li>
            `).join('')}
          </ul>
        </div>
      `;
      document.getElementById("detalle-carrera-content").innerHTML = html;
      document.getElementById("titulo-carrera").textContent = carrera;
      mostrarSeccion('detalle-carrera');
    });
}