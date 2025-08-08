const availableEvents = ['Music Festival', 'Tech Conference', 'Art Expo'];
const tickets = {};
function searchEvent() {
    const query = document.getElementById("searchEvent").value.trim();
    const found = availableEvents.filter(event => event.toLowerCase().includes(query.toLowerCase()));
    document.getElementById("searchResult").innerText = found.length
        ? `Events found: ${found.join(', ')}`
        : "No events found.";
}
function bookTicket() {
    const event = document.getElementById("eventName").value.trim();
    const name = document.getElementById("userName").value.trim();
    const count = document.getElementById("ticketCount").value;

    if (!event || !name || count < 1) {
        document.getElementById("bookingResult").innerText = "Please fill all fields correctly.";
        return;
    }

    const ticketId = 'TICKET' + Math.floor(Math.random() * 10000);
    tickets[ticketId] = { event, name, count };
    document.getElementById("bookingResult").innerText = `Ticket booked! Your Ticket ID is ${ticketId}`;
}
function viewTicket() {
    const id = document.getElementById("ticketId").value.trim();
    if (tickets[id]) {
        const t = tickets[id];
        document.getElementById("ticketInfo").innerText =
            `Ticket ID: ${id}\nEvent: ${t.event}\nName: ${t.name}\nTickets: ${t.count}`;
    } else {
        document.getElementById("ticketInfo").innerText = "Ticket not found.";
    }
}
