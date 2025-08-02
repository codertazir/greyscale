// Replace with your actual Render backend URL after deploying
const BACKEND_URL = "https://greyscale-backend.onrender.com";

const inputs = document.querySelectorAll('.code-box');
const status = document.getElementById('status');
const initButton = document.getElementById('initButton');

inputs.forEach((input, index) => {
  input.addEventListener('input', () => {
    if (input.value.length === 1 && index < 3) {
      inputs[index + 1].focus();
    }

    const code = Array.from(inputs).map(i => i.value).join('');

    if (code.length === 4) {
      inputs.forEach(i => i.disabled = true);

      fetch(`${BACKEND_URL}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      })
        .then(res => res.json())
        .then(data => {
          status.textContent = data.message;
          status.className = data.success ? 'green' : 'red';
        })
        .catch(() => {
          status.textContent = "Server error ❌";
          status.className = 'red';
        });
    }
  });
});

initButton.addEventListener('click', () => {
  fetch(`${BACKEND_URL}/init-gs`, { method: 'POST' })
    .then(res => res.json())
    .then(data => {
      status.textContent = data.message;
      status.className = data.success ? 'green' : 'red';
    })
    .catch(() => {
      status.textContent = "Server error ❌";
      status.className = 'red';
    });
});
