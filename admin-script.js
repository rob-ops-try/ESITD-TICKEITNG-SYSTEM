// SAMPLE DATA (so you SEE priorities immediately)
if (!localStorage.getItem('tickets')) {
  const sample = [
    {
      id: 1,
      subject: "Login issue",
      name: "John",
      department: "IT",
      priority: "Critical",
      status: "Pending"
    },
    {
      id: 2,
      subject: "Page not loading",
      name: "Anna",
      department: "Support",
      priority: "High",
      status: "Ongoing"
    },
    {
      id: 3,
      subject: "Feature request",
      name: "Mark",
      department: "Dev",
      priority: "Medium",
      status: "Review"
    },
    {
      id: 4,
      subject: "Typo error",
      name: "Lisa",
      department: "QA",
      priority: "Low",
      status: "Complete"
    }
  ];

  localStorage.setItem('tickets', JSON.stringify(sample));
}

function loadTickets() {
  const tickets = JSON.parse(localStorage.getItem('tickets')) || [];
  const table = document.getElementById('table');

  table.innerHTML = '';

  tickets.forEach((t, index) => {
    table.innerHTML += `
      <tr>
        <td>${t.id}</td>
        <td>${t.subject}</td>
        <td>${t.name}</td>
        <td>${t.department}</td>

        <td class="priority ${(t.priority || 'low').toLowerCase()}">
          ${t.priority || 'Low'}
        </td>

        <td>
          <span class="status ${(t.status || 'pending').toLowerCase()}">
            ${t.status || 'Pending'}
          </span>
        </td>

        <td>
          ${
            t.status !== "Complete"
              ? `<button onclick="markComplete(${index})">Complete</button>`
              : `<span class="done">✓ Done</span>`
          }
        </td>
      </tr>
    `;
  });
}

function markComplete(index) {
  const tickets = JSON.parse(localStorage.getItem('tickets')) || [];

  tickets[index].status = "Complete";

  localStorage.setItem('tickets', JSON.stringify(tickets));

  loadTickets();
}

loadTickets();