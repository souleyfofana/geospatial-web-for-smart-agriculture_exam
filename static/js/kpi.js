function calculerMoyenne(values) {
  const nums = values.filter(v => !isNaN(v));
  return (nums.reduce((a,b) => a+b, 0) / nums.length).toFixed(1);
}

function majKPI(csv, colonne, elementId) {
  Papa.parse(csv, {
    download: true,
    header: true,
    complete: function(results) {
      const data = results.data.map(d => parseFloat(d[colonne]?.toString().replace(",", ".")));
      const moyenne = calculerMoyenne(data);
      document.getElementById(elementId).textContent = moyenne;
    }
  });
}

//Température : moyenne de la colonne Diurne
majKPI("static/data/Temperature.csv", "Temperature_Diurne", "temp-avg");

// Humidité
majKPI("static/data/Humidite.csv", "Pourcentage_Humidite", "hum-avg");

// Pluviométrie
majKPI("static/data/Pluviometrie.csv", "mm_par_jour", "pluv-avg");
