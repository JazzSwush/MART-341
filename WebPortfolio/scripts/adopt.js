
const catSearch = document.getElementById("catSearch");
const ageFilter = document.getElementById("ageFilter");
const personalityFilter = document.getElementById("personalityFilter");
const sizeFilter = document.getElementById("sizeFilter");
const locationFilter = document.getElementById("locationFilter");
const searchButton = document.getElementById("searchCats");
const catGrid = document.getElementById("catGrid");
const catCount = document.getElementById("catCount");
const noCats = document.getElementById("noCats");

function searchCats() {

    const searchValue = catSearch.value.toLowerCase().trim();
    const ageValue = ageFilter.value.toLowerCase();
    const personalityValue = personalityFilter.value.toLowerCase();
    const sizeValue = sizeFilter.value.toLowerCase();
    const locationValue = locationFilter.value.toLowerCase().trim();

    const cats = catGrid.querySelectorAll(".cat-card");
    let visibleCats = 0;

    cats.forEach(function(cat) {

        const name = cat.dataset.name.toLowerCase();
        const breed = cat.dataset.breed.toLowerCase();
        const age = cat.dataset.age.toLowerCase();
        const personality = cat.dataset.personality.toLowerCase();
        const size = cat.dataset.size.toLowerCase();
        const location = cat.dataset.location.toLowerCase();

        const matchesSearch = name.includes(searchValue) || breed.includes(searchValue);
        const matchesAge = ageValue === "" || age === ageValue;
        const matchesPersonality = personalityValue === "" || personality === personalityValue;
        const matchesSize = sizeValue === "" || size === sizeValue;
        const matchesLocation = locationValue === "" || location.includes(locationValue);

        if (matchesSearch && matchesAge && matchesPersonality && matchesSize && matchesLocation) {
            cat.style.display = "block";
            visibleCats++;
        } else {
            cat.style.display = "none";
        }

    });

    catCount.textContent = visibleCats + (visibleCats === 1 ? " cat available" : " cats available");
    noCats.style.display = visibleCats === 0 ? "block" : "none";

}

searchButton.addEventListener("click", searchCats);

catSearch.addEventListener("input", searchCats);
ageFilter.addEventListener("change", searchCats);
personalityFilter.addEventListener("change", searchCats);
sizeFilter.addEventListener("change", searchCats);
locationFilter.addEventListener("input", searchCats);

// Update cat count when the page loads
searchCats();