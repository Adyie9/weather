const api = {
  key: "fcc8de7015bbb202209bbf0261babf4c",
  base: "https://api.openweathermap.org/data/2.5/"
}

const searchbox = document.querySelector('.search-box');
const checkBtn = document.getElementById('checkBtn');
const reloadBtn = document.getElementById('reloadBtn');

searchbox.addEventListener('keypress', setQuery);
checkBtn.addEventListener('click', () => {
  if (searchbox.value.trim() !== "") {
    getResults(searchbox.value);
  }
});
reloadBtn.addEventListener('click', () => {
  window.location.reload();
});

function setQuery(evt) {
  if (evt.keyCode == 13) {
    getResults(searchbox.value);
  }
}

function getResults(query) {
  // If user didn’t specify a country, assume India
  let finalQuery = query;
  if (!query.includes(",")) {
    finalQuery = `${query},IN`;
  }

  fetch(`${api.base}weather?q=${finalQuery}&units=metric&APPID=${api.key}`)
    .then(res => res.json())
    .then(data => {
      if (data.cod !== 200) {
        alert("City not found! Try another one.");
        return;
      }
      displayResults(data);
    })
    .catch(err => console.error("Error fetching weather:", err));
}

function displayResults(weather) {
  let city = document.querySelector('.location .city');
  city.innerText = `${weather.name}, ${weather.sys.country}`;

  let now = new Date();
  let date = document.querySelector('.location .date');
  date.innerText = dateBuilder(now);

  let temp = document.querySelector('.current .temp');
  temp.innerHTML = `${Math.round(weather.main.temp)}<span>°c</span>`;

  let weather_el = document.querySelector('.current .weather');
  weather_el.innerText = weather.weather[0].main;

  let hilow = document.querySelector('.hi-low');
  hilow.innerText = `${Math.round(weather.main.temp_min)}°c / ${Math.round(weather.main.temp_max)}°c`;
}

function dateBuilder(d) {
  let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  let day = days[d.getDay()];
  let date = d.getDate();
  let month = months[d.getMonth()];
  let year = d.getFullYear();

  return `${day} ${date} ${month} ${year}`;
}

// ✅ On page load, set today’s date immediately
window.addEventListener("load", () => {
  const now = new Date();
  document.querySelector(".location .date").innerText = dateBuilder(now);
});
