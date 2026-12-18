const destination = WEATHER_URL.trim();
if (/^https:\/\/script\.google\.com\/macros\/(?:s\/[\w-]+|d\/[\w.-]+\/s\/[\w-]+)\/exec$/.test(destination)) {
  const link = document.getElementById('launch');
  link.href = destination;
  link.hidden = false;
  link.style.display = 'block';
  document.getElementById('notice').hidden = true;
  if (navigator.standalone || matchMedia('(display-mode: standalone)').matches) {
    location.replace(destination);
  } else {
    document.getElementById('guide').hidden = false;
  }
}
