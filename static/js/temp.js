document.addEventListener("DOMContentLoaded", function() {
  Papa.parse(window.location.origin + "/static/data/Temperature.csv", {
    download: true,
    header: true,
    dynamicTyping: true,
    complete: function(results) {
      const data = results.data.filter(d => d.Mois && d.Temperature_Diurne && d.Temperature_Nocturne);

      const mois = data.map(d => d.Mois);
      const diurne = data.map(d => parseFloat(d.Temperature_Diurne));
      const nocturne = data.map(d => parseFloat(d.Temperature_Nocturne));

      const trace1 = {
        x: mois,
        y: diurne,
        mode: "lines+markers",
        name: "Température Diurne (°C)",
        line: { color: "#6d4c41", width: 3 }
      };

      const trace2 = {
        x: mois,
        y: nocturne,
        mode: "lines+markers",
        name: "Température Nocturne (°C)",
        line: { color: "#8d6e63", width: 3, dash: "dot" }
      };

      const layout = {
        title: "Évolution des Températures",
        xaxis: { title: "Mois" },
        yaxis: { title: "Température (°C)" },
        plot_bgcolor: "#f9f4ec",
        paper_bgcolor: "#f9f4ec"
      };

      Plotly.newPlot("graph-temp", [trace1, trace2], layout);
    },
    error: function(err) {
      console.error("Erreur de chargement du CSV Température :", err);
    }
  });
});
