// public/js/sql.js
// Generic POST demo (not used by specific pages but kept for testing)
document.getElementById('postSqlForm')?.addEventListener('submit', async function (event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = {
    param1: formData.get('param1'),
    param2: formData.get('param2'),
    paramN: formData.get('paramN')
  };
  console.log('[DEBUG] generic post data:', data);
  try {
    // Call nosql route as an example (or define a dedicated sql route.)
    const response = await fetch('/nosql/post', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const message = await response.text();
    document.getElementById('postSqlResult').innerText = message;
  } catch (err) {
    console.error(err);
    document.getElementById('postSqlResult').innerText = 'Error sending the form.';
  }
});

// Get all persons example (bind to #getAllBtn)
document.getElementById('getAllBtn')?.addEventListener('click', async function () {
  try {
    const response = await fetch('/sql/get-all-person');
    const data = await response.json();

    const list = document.getElementById('getAllResult');
    list.innerHTML = '';

    if (!Array.isArray(data) || data.length === 0) {
      list.innerHTML = '<li>No hay registros</li>';
      return;
    }

    data.forEach(entry => {
      const li = document.createElement('li');
      li.textContent = JSON.stringify(entry);
      list.appendChild(li);
    });
  } catch (error) {
    console.error('Error getting data:', error);
    document.getElementById('getAllResult').innerHTML = '<li>Error obtaining info.</li>';
  }
});

// Get one person by id_card
document.getElementById('getOneSqlForm')?.addEventListener('submit', async function (event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const id = formData.get('id');
  try {
    const response = await fetch(`/sql/get-one-person/${id}`);
    if (!response.ok) {
      document.getElementById('getOneResult').innerHTML = '<li>No se encontró ningún registro.</li>';
      return;
    }
    const data = await response.json();

    const resultContainer = document.getElementById('getOneResult');
    resultContainer.innerHTML = '';
    const ul = document.createElement('ul');
    for (const key in data) {
      const li = document.createElement('li');
      li.textContent = `${key}: ${data[key]}`;
      ul.appendChild(li);
    }
    resultContainer.appendChild(ul);
  } catch (error) {
    console.error('Error getting data:', error);
    document.getElementById('getOneResult').innerHTML = '<li>Error al obtener información.</li>';
  }
});
