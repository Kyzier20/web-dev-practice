const form = document.querySelector("#country-form");
const country = document.querySelector("#country");
const countryName = document.querySelector("#country-name");
const capital = document.querySelector("#capital");
const region = document.querySelector("#region");
const subregion = document.querySelector("#subregion");
const population = document.querySelector("#population");
const language = document.querySelector("#language");
const currency = document.querySelector("#currency");
// TODO J1: Select the subregion and population elements using querySelector.

form.addEventListener("submit", function(event) { 
    event.preventDefault();
    // TODO J2: Prevent the default form submission.

    // TODO J3: Retrieve the dropdown value and store it in selectedCountry.
    const countrySelect = document.querySelector("#country");
    const selectedCountry = countrySelect.value;
    const url = "https://countries.dev/alpha/" + selectedCountry;
    countryName.textContent = "Loading...";

    fetch(url)
    // TODO J4: Use fetch() to request information from url.
    .then(response => response.json())
    .then(data => {
        countryName.textContent = data.name;
    // TODO J5: Add a .then() that parses the response as JSON.
    
    // Insert both lines directly above the .then() below.

            // TODO J6: Display the capital.
            capital.textContent = data.capital;

            // TODO J7: Display the region.
            region.textContent = data.region;

            // TODO J8: Display the subregion.
            subregion.textContent = data.subregion;

            // TODO J9: Display the population.
            population.textContent = data.population;

            // TODO J10: Display your additional detail (Part 4).
            currency.textContent = data.currencies[0].code;
        })
        .catch(error => {
            console.error(error);
            countryName.textContent = "Unable to load country information.";
        });
});
