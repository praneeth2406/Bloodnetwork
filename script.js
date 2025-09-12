// Donor Registration
const donorForm = document.getElementById('donorForm');
if (donorForm) {
  donorForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const donorData = {
      name: document.getElementById('name').value,
      blood_type: document.getElementById('blood_type').value,
      location: document.getElementById('location').value,
      phone: document.getElementById('phone').value,
    };

    const res = await fetch('http://localhost:5000/api/donors/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(donorData)
    });
    const data = await res.json();
    alert(data.message);
  });
}

// Donor Search
const searchForm = document.getElementById('searchForm');
if (searchForm) {
  searchForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const blood_type = document.getElementById('blood_type').value;
    const location = document.getElementById('location').value;

    const resp = await fetch(`http://localhost:5000/api/search?blood_type=${encodeURIComponent(blood_type)}&location=${location}`);
    const donors = await resp.json();
    console.log(donors);
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = await donors.map(d => `<p>${d.name} - ${d.blood_type} - ${d.location} - ${d.phone}</p>`).join('');
  });
}
