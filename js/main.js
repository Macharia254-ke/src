function shareOnWhatsApp() {
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const age = document.getElementById('age').value;
    const dob = document.getElementById('dob').value;
    const email = document.getElementById('email').value;
    const residence = document.getElementById('residence').value;
    const additionalInfo = document.getElementById('additional-info').value;

    const message = `Personal Details:\nName: ${firstName} ${lastName}\nAge: ${age}\nDate of Birth: ${dob}\nEmail: ${email}\nResidence: ${residence}\nAdditional Info: ${additionalInfo}`;
    const whatsappLink = `https://wa.me/?text=${encodeURIComponent(message)}`;

    window.open(whatsappLink, '_blank');
}

function togglePasswordVisibility() {
    const passwordField = document.getElementById('password');
    const toggleButton = document.getElementById('toggle-password');

    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        toggleButton.textContent = 'Hide Password';
    } else {
        passwordField.type = 'password';
        toggleButton.textContent = 'Show Password';
    }
}

document.getElementById('share-button').addEventListener('click', shareOnWhatsApp);
document.getElementById('toggle-password').addEventListener('click', togglePasswordVisibility);