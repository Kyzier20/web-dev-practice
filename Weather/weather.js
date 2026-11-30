//Select the empty paragraph that will show the current temperature using querySelector
const p2 = document.querySelector("#humidity");
const url =
    "https://api.open-meteo.com/v1/forecast" +
    "?latitude=39.81&longitude=-75.93" +
    "&current=temperature_2m,relative_humidity_2m" +
    "&temperature_unit=fahrenheit";
fetch(url)
    .then(response => response.json())
    .then(data => {
        //Set the text of paragraph to reflect the current temperature. Include an F after the value
        // (to represent Fahrenheit)
        const temperatureParagraph = document.querySelector("#temperature");
        temperatureParagraph.textContent = `${data.current.temperature_2m}°F`;
        p2.textContent = `${data.current.relative_humidity_2m}%`;
    });