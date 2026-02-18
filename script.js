import L from 'leaflet';

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('header nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Reservation form handling
    const form = document.getElementById('reservation-form');
    const confirmationMessage = document.getElementById('confirmation-message');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent actual form submission

            // Basic validation feedback (could be more complex)
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const guests = document.getElementById('guests').value;

            if (name && email && date && time && guests) {
                // Simulate successful submission
                confirmationMessage.textContent = `Gracias, ${name}. Tu reserva para ${guests} personas el ${date} a las ${time} ha sido recibida. Te contactaremos por email.`;
                confirmationMessage.style.color = 'green';
                form.reset(); // Clear the form
            } else {
                confirmationMessage.textContent = 'Por favor, completa todos los campos requeridos.';
                 confirmationMessage.style.color = 'red';
            }

            // Hide message after a few seconds
             setTimeout(() => {
                 confirmationMessage.textContent = '';
             }, 7000);
        });
    }

    // Initialize Leaflet Map
    const mapElement = document.getElementById('map');
    if (mapElement) {
        // Coordinates for the restaurant (Example: Central Park, NYC)
        const lat = 40.7829;
        const lon = -73.9654;
        const restaurantName = "Restaurante Delicioso (Ubicación Ejemplo)";

        try {
            const map = L.map('map').setView([lat, lon], 15); // Coordinates and zoom level

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(map);

            // Add a marker
            L.marker([lat, lon]).addTo(map)
                .bindPopup(`<b>${restaurantName}</b><br>Calle Falsa 123.`)
                .openPopup();
        } catch (error) {
            console.error("Error initializing Leaflet map:", error);
            mapElement.innerHTML = `<p style="color: red; text-align: center;">Error al cargar el mapa. Asegúrate de tener conexión a internet.</p>`;
        }
    } else {
        console.log("Map element not found");
    }

});

