// Lấy vị trí và thời tiết
navigator.geolocation.getCurrentPosition(async (position) => {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;
  const apiKey = "45c70ecaa1bd6e75b3fc060ce4f500b4"; // Bạn cần đăng ký để lấy key
  
  const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`);
  const data = await response.json();
  
  console.log(`Thời tiết hiện tại: ${data.main.temp}°C, ${data.weather[0].description}`);
});