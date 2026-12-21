const input = document.getElementById("codeInput");
const button = document.getElementById("searchBtn");
const result = document.getElementById("result");

button.addEventListener("click", async () => {
  const code = input.value.trim().toUpperCase();
  if (!code) {
    result.innerHTML = "<p>Please enter a country code.</p>";
    return;
  }

  result.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch("https://countries.dev/alpha/" + code);
    if (!response.ok) {
      throw new Error("Not found");
    }
    const data = await response.json();

    const languages = data.languages.map(l => l.name).join(", ");
    const currencies = data.currencies.map(c => c.name + " (" + c.code + ")").join(", ");
    const borders = data.borders.length ? data.borders.join(", ") : "None";

    result.innerHTML = `
      <img src="${data.flags.png}" alt="Flag of ${data.name}">
      <h2>${data.flag} ${data.name}</h2>
      <p><b>Native Name:</b> ${data.nativeName}</p>
      <p><b>Alpha-2 Code:</b> ${data.alpha2Code}</p>
      <p><b>Alpha-3 Code:</b> ${data.alpha3Code}</p>
      <p><b>Numeric Code:</b> ${data.numericCode}</p>
      <p><b>CIOC:</b> ${data.cioc}</p>
      <p><b>Capital:</b> ${data.capital}</p>
      <p><b>Region:</b> ${data.region}</p>
      <p><b>Subregion:</b> ${data.subregion}</p>
      <p><b>Population:</b> ${data.population.toLocaleString()}</p>
      <p><b>Population Density:</b> ${data.populationDensity}</p>
      <p><b>Area:</b> ${data.area} km²</p>
      <p><b>Gini:</b> ${data.gini}</p>
      <p><b>Demonym:</b> ${data.demonym}</p>
      <p><b>Languages:</b> ${languages}</p>
      <p><b>Currencies:</b> ${currencies}</p>
      <p><b>Calling Codes:</b> ${data.callingCodes.join(", ")}</p>
      <p><b>Top Level Domain:</b> ${data.topLevelDomain.join(", ")}</p>
      <p><b>Timezones:</b> ${data.timezones.join(", ")}</p>
      <p><b>Borders:</b> ${borders}</p>
      <p><b>Latitude/Longitude:</b> ${data.latlng.join(", ")}</p>
      <p><b>Independent:</b> ${data.independent}</p>
      <p><b>Flag Emoji:</b> ${data.flag}</p>
      <p><b>Flag PNG:</b> <a href="${data.flags.png}">Open</a></p>
      <p><b>Flag SVG:</b> <a href="${data.flags.svg}">Open</a></p>
    `;
  } catch (error) {
    result.innerHTML = "<p>Country not found. Try a 2-letter code like ET, US, JP.</p>";
  }
});

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    button.click();
  }
});
