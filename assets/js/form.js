// Contact Form Submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const form = this;
    const alertBox = document.getElementById('alert-message');

    fetch('mail.php', {
        method: 'POST',
        body: new FormData(form)
    })
    .then(res => res.json())
    .then(data => {
        alertBox.innerHTML = data.message;
        alertBox.style.color = data.status === 'success' ? 'green' : 'red';
        if (data.status === 'success') form.reset();
    })
    .catch(() => {
        alertBox.innerHTML = 'Something went wrong';
        alertBox.style.color = 'red';
    });
});
