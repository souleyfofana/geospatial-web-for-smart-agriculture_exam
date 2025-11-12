document.addEventListener("DOMContentLoaded", function() {
  Papa.parse(window.location.origin + "/static/data/pluviometrie.csv", {
    download: true,
    header: true,
    dynamicTyping: true,
    complete: function(results) {
      const data = results.data.filter(d => d.Mois && d.mm_par_jour);

      const mois = data.map(d => d.Mois);
      const mm_par_jour = data.map(d => parseFloat(d.mm_par_jour.replace(",", ".")));

      const trace = {
        x: mois,
        y: mm_par_jour,
        type: "bar",
        marker: { color: "#6d4c41" },
        name: "Pluviométrie moyenne"
      };

      const layout = {
        title: "Pluviométrie moyenne par mois",
        xaxis: { title: "Mois" },
        yaxis: { title: "mm/jour" },
        plot_bgcolor: "#f9f4ec",
        paper_bgcolor: "#f9f4ec"
      };

      Plotly.newPlot("graph-pluvio", [trace], layout);
    },
    error: function(err) {
      console.error("Erreur de chargement du CSV Pluviométrie :", err);
    }
  });
});
