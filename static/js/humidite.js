Papa.parse("static/data/Humidite.csv", {
  download: true,
  header: true,
  dynamicTyping: true,
  delimiter: ";", 
  complete: function(results) {
    const data = results.data;

    // Extraction des mois et des valeurs
    const mois = data.map(d => d.Mois);
    const humidite = data.map(d => parseFloat(d.Pourcentage_humidite));

    // Vérification console
    console.log(" Données d’humidité chargées :", mois, humidite);

    // Création du graphique Plotly
    Plotly.newPlot("graph-humidite", [{
      x: mois,
      y: humidite,
      type: "scatter",
      mode: "lines+markers",
      line: { color: "#8d6e63", width: 3 },
      marker: { size: 6 },
      name: "Humidité (%)"
    }], {
      title: "Taux d’humidité moyen par mois",
      xaxis: { title: "Mois" },
      yaxis: { title: "Pourcentage (%)" },
      plot_bgcolor: "#f9f4ec",
      paper_bgcolor: "#f9f4ec"
    });
  },
  error: function(err) {
    console.error("Erreur de chargement du CSV Humidité :", err);
  }
});
