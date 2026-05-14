
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.getElementById('smd-refresh');



async function getRainChance() {

  const apiKey = "2a8c6640fff844949ed93948261005";

  const city = "Calicut";

  const response = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=1&aqi=yes&alerts=yes`
  );

  const data = await response.json();

  const temperature = data.current.temp_c;

  const rainChance =
    data.forecast.forecastday[0].day.daily_chance_of_rain;

  document.getElementById('smd-kpi-water').textContent =
    temperature + '°C';
}



  function refreshKPIs() {
   
    document.getElementById('smd-kpi-traffic').textContent = (Math.floor(Math.random()*16) + 36) + '%';
    document.getElementById('smd-kpi-air').textContent     = (Math.floor(Math.random()*13) + 80) + '%';
    
    document.getElementById('smd-kpi-energy').textContent  = (Math.floor(Math.random()*8)  + 90) + '%';


    var bars = document.querySelectorAll('.smd-bar');
    for (var i = 0; i < bars.length; i++) {
      bars[i].style.height = (Math.floor(Math.random()*61) + 25) + '%';
    }
  getRainChance();
  }

  btn.setAttribute('type', 'button');

  btn.addEventListener('click', refreshKPIs);
  refreshKPIs();
});
