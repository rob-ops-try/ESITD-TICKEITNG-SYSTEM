function addTicket() {
  const subject = document.getElementById('subject').value;
  const name = document.getElementById('name').value;
  const department = document.getElementById('department').value;

  // ✅ SAFE priority
  const priorityEl = document.getElementById('priority');
  const priority = priorityEl ? priorityEl.value : "Low";

  // ✅ DEFAULT status (since no field exists)
  const status = "Pending";

  if (!subject || !name || !priority) {
    alert('Fill all fields');
    return;
  }

  const tickets = JSON.parse(localStorage.getItem('tickets')) || [];

  const newTicket = {
    id: tickets.length + 1,
    subject,
    name,
    department,
    priority, // ✅ NOW SAVED
    status    // ✅ DEFAULT ADDED
  };

  tickets.push(newTicket);
  localStorage.setItem('tickets', JSON.stringify(tickets));

  alert('Ticket submitted!');
}