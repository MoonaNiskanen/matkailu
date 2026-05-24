/* Estää selainta palauttamasta scroll-position */
history.scrollRestoration = "manual";

/* Scrollaa sivun alkuun */
window.addEventListener("load", () => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant"
  });
});

async function getWeather(latitude, longitude, elementId) {

  const weatherDiv = document.getElementById(elementId);

  try {

    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );

    const data = await response.json();

    const weather = data.current_weather;

    weatherDiv.innerHTML = `
      <p><strong>Lämpötila:</strong> ${weather.temperature}°C</p>
      <p><strong>Tuuli:</strong> ${weather.windspeed} km/h</p>
      <p><strong>Aika:</strong> ${weather.time}</p>
    `;

  } catch (error) {

    weatherDiv.innerHTML = `
      <p>Sään lataaminen epäonnistui.</p>
    `;

    console.error(error);
  }
}

/* Helsinki */
getWeather(60.1699, 24.9384, "helsinkiWeather");

/* Oslo */
getWeather(59.9139, 10.7522, "osloWeather");

/* Reykjavik */
getWeather(64.1466, -21.9426, "reykjavikWeather");

/* Lomake */
const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (event) {

  // Estää sivun refreshin
  event.preventDefault();

  // Tyhjentää lomakkeen
  form.reset();

  // Näyttää viestin
  successMessage.classList.remove("d-none");

  // Fade in
  setTimeout(() => {
    successMessage.classList.add("show");
  }, 10);

  // Piilottaa viestin 4 sekunnin jälkeen
  setTimeout(() => {
    successMessage.classList.remove("show");

    setTimeout(() => {
      successMessage.classList.add("d-none");
    }, 300);

  }, 4000);
});