// public/js/home.js
document.getElementById('postSqlForm-home')?.addEventListener('submit', async function (event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const data = {
    // Allow id_homes optional — backend will handle AUTO_INCREMENT if absent
    id_homes: formData.get('id_homes') || undefined,
    address: formData.get('address'),
    social_stratum: formData.get('social_stratum'),
    municipality: formData.get('municipality')
  };

  console.log('[DEBUG] home data:', data);

  try {
    const response = await fetch('/sql/post-home', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const message = await response.text();
    document.getElementById('postSqlResult').innerText = message;
  } catch (error) {
    console.error('Error:', error);
    document.getElementById('postSqlResult').innerText = 'Error sending the form.';
  }
});
