document.getElementById('btnIniciar').onclick = function() {
  document.getElementById('inicio').style.display = 'none';
  document.getElementById('nivel-educativo').style.display = 'block';
};

// ...código existente...

document.addEventListener("DOMContentLoaded", function() {
  const botonesNivel = document.querySelectorAll(".nivel-btn");
  botonesNivel.forEach(btn => {
    btn.addEventListener("click", function() {
      const nivel = btn.getAttribute("data-nivel");
      if (nivel === "basica-superior") {
        window.location.href = "test-basica-superior.html";
      } else if (nivel === "bachillerato") {
        // window.location.href = "test.html";
      }
    });
  });
});

// ...código existente...
document.querySelectorAll('.nivel-btn').forEach(btn => {
  btn.onclick = function() {
    if (btn.dataset.nivel === 'bachillerato') {
      window.location.href = 'test.html';
    }
  };
});