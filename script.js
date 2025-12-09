let mainDiv = document.querySelector(".main")
let cityDiv = document.querySelector(".city")
let timeDiv = document.querySelector(".time")
let weaterDiv = document.querySelector(".weater")
let tempDiv = document.querySelector(".temp")
let iconDiv = document.querySelector(".weather__icon")
let speedDiv = document.querySelector(".speed")

fetch('https://api.openweathermap.org/data/2.5/forecast?q=Minsk&appid=a94d0a5ac08570add4b47b8da933f247&lang=ru&units=metric')
.then((response) =>  response.json())
.then((data) => {
  const weatherData = data.list
  const cityData = data.city
  const date = new Date(weatherData[0].dt * 1000);

  cityDiv.innerText = cityData.name
  timeDiv.innerText = `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`
  weaterDiv.innerText = weatherData[0].weather[0].description
  iconDiv.src = `https://openweathermap.org/img/wn/${weatherData[0].weather[0].icon}.png`
  tempDiv.innerText = weatherData[0].main.temp.toFixed() + "°С"
  speedDiv.innerText = weatherData[0].wind.speed.toFixed() + " м/с"

  for (let i = 8; i < weatherData.length; i += 8) {
    let dayDate = new Date(weatherData[i].dt * 1000);
    let day = dayDate.getDay().toString().padStart(2, '0');
    let dayMonth = dayDate.getMonth().toString().padStart(2, '0');
    let dayHours = dayDate.getHours().toString().padStart(2, '0');
    let dayMinutes = dayDate.getMinutes().toString().padStart(2, '0');
    let dayTemp = weatherData[i].main.temp.toFixed()
    let dayIcon = weatherData[i].weather[0].icon
    mainDiv.innerHTML += `
      <div class="day__info">
        <div class="day__date">
          <p>${day}.${dayMonth}</p>
          <p>${dayHours}.${dayMinutes}</p>
        </div>
        <div class="day__icon">
          <img src="https://openweathermap.org/img/wn/${dayIcon}.png" alt="">
        </div>
        <div class="day__temp">
          <p>${dayTemp}°C</p>
        </div>
      </div>
    `;
  }
})