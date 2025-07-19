document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.read-more-btn');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const description = button.nextElementSibling;

            if (description.style.display === 'none' || description.style.display === '') {
                description.style.display = 'block';
                button.textContent = 'Read Less'; // Change button text
            } else {
                description.style.display = 'none';
                button.textContent = 'Read More'; // Change button text back
            }
        });
    });
});

