// DOM elements
const form = document.getElementById("bookingForm");
const list = document.getElementById("bookingList");
const message = document.getElementById("message");

// Data storage
let bookings = [];

// Event handling
form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const eventType = document.getElementById("event").value;
    const tickets = Number(document.getElementById("tickets").value);

    // Validation
    if (name === "" || email === "" || eventType === "" || tickets <= 0) {
        message.textContent = "Please fill all fields correctly.";
        message.className = "error";
        return;
    }

    if (tickets < 1 > 5) {
        message.textContent = "Maximum 5 tickets allowed.";
        message.className = "error";
        return;
    }

    // Create booking object
    const booking = {
        name,
        email,
        eventType,
        tickets
    };

    // Store booking
    bookings.push(booking);

    // Update UI
    displayBookings();

    // Success feedback
    message.textContent = "Event booked successfully!";
    message.className = "success";
    form.reset();
});

// Display bookings
function displayBookings() {
    list.innerHTML = "";

    bookings.forEach((book, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
      ${book.name} - ${book.eventType} (${book.tickets})
      <button onclick="cancelBooking(${index})">X</button>
    `;
        list.appendChild(li);
    });
}

// Cancel booking
function cancelBooking(index) {
    bookings.splice(index, 1);
    displayBookings();
}