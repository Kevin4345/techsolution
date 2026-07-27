document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('bookingForm');
  const messageBox = document.getElementById('bookFormMessage');

  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const notRobot = document.getElementById('notRobot').checked;
    if (!notRobot) {
      messageBox.style.color = 'red';
      messageBox.textContent = 'Please confirm you are not a robot before booking.';
      return;
    }

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;

    if (!name || !email || !phone || !service) {
      messageBox.style.color = 'red';
      messageBox.textContent = 'Please fill in all required fields.';
      return;
    }

    messageBox.style.color = 'green';
    messageBox.textContent = 'Thank you, ' + name + '! Your booking request has been received. We will contact you soon.';

    form.reset();
  });
});