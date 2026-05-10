fetch("resultados.json")

.then(response => response.json())

.then(data => {

  const colores = Object.keys(data.frecuencia_color);
  const valores = Object.values(data.frecuencia_color);

  const palette = [
    "#00f5ff",
    "#ff00ea",
    "#00ff88",
    "#ff9900",
    "#ff3355",
    "#8b5cf6"
  ];

  // =========================
  // TARJETAS
  // =========================

  const cards = document.getElementById("cards");

  const info = [
    ["Media", data.media],
    ["Mediana", data.mediana],
    ["Moda", data.moda],
    ["Peso Promedio", data.stats.peso.mean.toFixed(2)],
    ["Altura Promedio", data.stats.altura.mean.toFixed(2)],
    ["Velocidad Promedio", data.stats.velocidad.mean.toFixed(2)]
  ];

  info.forEach(item => {

    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `
      <h3>${item[0]}</h3>
      <p class="counter">${item[1]}</p>
    `;

    cards.appendChild(card);

  });

  // =========================
  // ESTADISTICAS EXTRA
  // =========================

  document.getElementById("estadisticas").innerHTML = `

    <div class="insight">
      Total de registros:
      <strong>${data.datos.length}</strong>
    </div>

    <div class="insight">
      Color más frecuente:
      <strong>${colores[0]}</strong>
    </div>

    <div class="insight">
      Velocidad máxima:
      <strong>${data.stats.velocidad.max}</strong>
    </div>

    <div class="insight">
      Velocidad mínima:
      <strong>${data.stats.velocidad.min}</strong>
    </div>

    <div class="insight">
      Desviación estándar:
      <strong>
        ${data.stats.velocidad.std.toFixed(2)}
      </strong>
    </div>

    <div class="insight">
      Varianza:
      <strong>
        ${data.stats.velocidad.var.toFixed(2)}
      </strong>
    </div>

    <div class="insight">
      Outliers detectados:
      <strong>
        ${data.outliers.length}
      </strong>
    </div>

    <div class="insight">
      Total de colores:
      <strong>
        ${data.info_general.total_colores}
      </strong>
    </div>

  `;

  // =========================
  // GRAFICA BARRAS
  // =========================

  new Chart(document.getElementById("barras"), {

    type: "bar",

    data: {
      labels: colores,

      datasets: [{
        label: "Frecuencia",

        data: valores,

        backgroundColor: palette,

        borderRadius: 12
      }]
    },

    options: {
      plugins: {
        legend: {
          labels: {
            color: "white"
          }
        }
      },

      scales: {
        x: {
          ticks: {
            color: "white"
          }
        },

        y: {
          ticks: {
            color: "white"
          }
        }
      }
    }

  });

  // =========================
  // PASTEL
  // =========================

  new Chart(document.getElementById("pastel"), {

    type: "doughnut",

    data: {

      labels: colores,

      datasets: [{
        data: valores,
        backgroundColor: palette
      }]
    }

  });

  // =========================
  // POLIGONO
  // =========================

  new Chart(document.getElementById("poligono"), {

    type: "line",

    data: {

      labels: colores,

      datasets: [{
        label: "Frecuencia Acumulada",

        data: Object.values(data.frecuencia_acumulada),

        borderColor: "#00f5ff",

        backgroundColor: "rgba(0,245,255,0.2)",

        fill: true,

        tension: 0.4
      }]
    }

  });

  // =========================
  // HISTOGRAMA
  // =========================

  const velocidades = data.datos.map(d => d.velocidad);

  new Chart(document.getElementById("histograma"), {

    type: "bar",

    data: {

      labels: velocidades,

      datasets: [{
        label: "Velocidades",

        data: velocidades,

        backgroundColor: "#8b5cf6"
      }]
    }

  });

  // =========================
  // RADAR
  // =========================

  new Chart(document.getElementById("radar"), {

    type: "radar",

    data: {

      labels: [
        "Peso",
        "Altura",
        "Velocidad"
      ],

      datasets: [{

        label: "Promedios",

        data: [
          data.stats.peso.mean,
          data.stats.altura.mean,
          data.stats.velocidad.mean
        ],

        borderColor: "#00ff88",

        backgroundColor: "rgba(0,255,136,0.3)"
      }]
    }

  });

  // =========================
  // SCATTER
  // =========================

  new Chart(document.getElementById("scatter"), {

    type: "scatter",

    data: {

      datasets: [{

        label: "Peso vs Velocidad",

        data: data.datos.map(d => ({
          x: d.peso,
          y: d.velocidad
        })),

        backgroundColor: "#ff00ea"
      }]
    }

  });

  // =========================
// CORRELACION
// =========================

new Chart(document.getElementById("correlacionChart"), {

  type: "radar",

  data: {

    labels: [
      "Peso-Altura",
      "Peso-Velocidad",
      "Altura-Velocidad"
    ],

    datasets: [{

      label: "Correlación",

      data: [

        data.correlacion.peso_altura,

        data.correlacion.peso_velocidad,

        data.correlacion.altura_velocidad
      ],

      backgroundColor:
        "rgba(255,0,234,0.3)",

      borderColor: "#ff00ea",

      borderWidth: 3
    }]
  }
});

  // =========================
  // TABLA
  // =========================

  const tabla = document.getElementById("tabla-datos");

  data.datos.forEach(d => {

    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${d.peso}</td>
      <td>${d.altura}</td>
      <td>${d.velocidad}</td>
      <td>${d.color}</td>
    `;

    tabla.appendChild(fila);

  });

  // =========================
  // BUSCADOR
  // =========================

  document.getElementById("buscar")

  .addEventListener("keyup", e => {

    const texto = e.target.value.toLowerCase();

    document.querySelectorAll("#tabla-datos tr")

    .forEach(fila => {

      fila.style.display = fila.innerText
      .toLowerCase()
      .includes(texto)

      ? ""

      : "none";

    });

  });

  // =========================
  // DESCARGAR JSON
  // =========================

  document.getElementById("descargar")

  .addEventListener("click", () => {

    window.open("resultados.json");

  });

  // =========================
  // RANKING
  // =========================

  const ranking =
  document.getElementById("ranking");

  data.ranking_velocidad.forEach(d => {

    const fila =
    document.createElement("tr");

    fila.innerHTML = `
      <td>${d.peso}</td>
      <td>${d.altura}</td>
      <td>${d.velocidad}</td>
      <td>${d.color}</td>
    `;

    ranking.appendChild(fila);

  });

  // =========================
// BOXPLOT SIMULADO
// =========================

new Chart(document.getElementById("boxplot"), {

  type: "bar",

  data: {

    labels: ["Min", "Q1", "Media", "Q3", "Max"],

    datasets: [{

      label: "Distribución Velocidad",

      data: [

        data.stats.velocidad.min,

        data.stats.velocidad.percentiles["25"],

        data.stats.velocidad.mean,

        data.stats.velocidad.percentiles["75"],

        data.stats.velocidad.max
      ],

      backgroundColor: [
        "#00f5ff",
        "#00ff88",
        "#ff00ea",
        "#ff9900",
        "#ff3355"
      ],

      borderRadius: 10
    }]
  }
});

// =========================
// CORRELACION
// =========================

new Chart(document.getElementById("correlacionChart"), {

  type: "radar",

  data: {

    labels: [
      "Peso-Altura",
      "Peso-Velocidad",
      "Altura-Velocidad"
    ],

    datasets: [{

      label: "Correlación",

      data: [

        data.correlacion.peso_altura,

        data.correlacion.peso_velocidad,

        data.correlacion.altura_velocidad
      ],

      backgroundColor:
      "rgba(255,0,234,0.2)",

      borderColor: "#ff00ea",

      pointBackgroundColor: "#ff00ea",

      pointRadius: 5,

      borderWidth: 3
    }]
  },

  options: {

    responsive: true,

    scales: {

      r: {

        min: -1,

        max: 1,

        ticks: {
          color: "white",
          backdropColor: "transparent"
        },

        grid: {
          color: "rgba(255,255,255,0.1)"
        },

        pointLabels: {
          color: "white",
          font: {
            size: 14
          }
        }
      }
    },

    plugins: {

      legend: {

        labels: {
          color: "white"
        }
      }
    }
  }
});

});