// public/js/nosql.js
// POST (create document with id)
document.getElementById('postNoSqlForm')?.addEventListener('submit', async function (event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = {
    id: formData.get('id'),
    param1: formData.get('param1'),
    param2: formData.get('param2'),
    paramN: formData.get('paramN')
  };

  console.log('[DEBUG] nosql post data:', data);

  try {
    const response = await fetch('/nosql/post', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    document.getElementById('postNoSqlResult').innerText = JSON.stringify(result);
  } catch (err) {
    console.error(err);
    document.getElementById('postNoSqlResult').innerText = 'Error sending nosql form.';
  }
});

// GET all
document.getElementById('getAllBtn')?.addEventListener('click', async function () {
  try {
    const response = await fetch('/nosql/all');
    const data = await response.json();
    const list = document.getElementById('getAllResult');
    list.innerHTML = '';
    if (!Array.isArray(data) || data.length === 0) {
      list.innerHTML = '<li>No hay documentos</li>';
      return;
    }
    data.forEach(entry => {
      const li = document.createElement('li');
      li.textContent = JSON.stringify(entry);
      list.appendChild(li);
    });
  } catch (err) {
    console.error(err);
    document.getElementById('getAllResult').innerHTML = '<li>Error fetching docs</li>';
  }
});

// GET one by id
document.getElementById('getOneNoSqlForm')?.addEventListener('submit', async function (event) {
  event.preventDefault();
  const formData = new FormData(event.target);
  const id = formData.get('id');
  try {
    const response = await fetch(`/nosql/one/${id}`);
    if (!response.ok) {
      document.getElementById('getOneResult').innerHTML = '<li>No se encontró.</li>';
      return;
    }
    const data = await response.json();
    const ul = document.createElement('ul');
    for (const key in data) {
      const li = document.createElement('li');
      li.textContent = `${key}: ${data[key]}`;
      ul.appendChild(li);
    }
    const container = document.getElementById('getOneResult');
    container.innerHTML = '';
    container.appendChild(ul);
  } catch (err) {
    console.error(err);
    document.getElementById('getOneResult').innerHTML = '<li>Error al obtener documento</li>';
  }
});
