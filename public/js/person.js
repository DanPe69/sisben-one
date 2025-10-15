// public/js/person.js
document.getElementById('postSqlForm-person')?.addEventListener('submit', async function (event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const data = {
    name: formData.get('name'),
    edad: parseInt(formData.get('edad'), 10),
    sex: formData.get('sex'),
    homes_id_homes: parseInt(formData.get('homes_id_homes') || formData.get('home_id'), 10) // accept both names
  };

  console.log('[DEBUG] person data:', data);

  try {
    const response = await fetch('/sql/post-person', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const message = await response.text();
    document.getElementById('postSqlResult').innerText = message;
  } catch (error) {
    console.error('Error:', error);
    document.getElementById('postSqlResult').innerText = 'Error enviando el formulario.';
  }
});
