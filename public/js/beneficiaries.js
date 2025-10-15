// public/js/beneficiaries.js
document.getElementById('postSqlForm-beneficiaries')?.addEventListener('submit', async function (event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = {
    admission_date: formData.get('admission_date'),
    person_id_person: formData.get('person_id_person')
  };

  console.log('[DEBUG] beneficiaries data:', data);

  try {
    const response = await fetch('/sql/post-beneficiary', {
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
