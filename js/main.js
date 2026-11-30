// ===== Cin Cin Club - main.js =====

// DATA E ORA NEL TITOLO DELLA SCHEDA
const now = new Date();
document.title = document.title + " | loaded on " + now.toLocaleDateString() + " at " + now.toLocaleTimeString();

// PRENOTAZIONE FINTA (mock-up dell'e-commerce)
const form = document.querySelector('#booking-form');

// Questo file è caricato anche nella home, dove il modulo non c'è: per questo controlll prima che esista
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();                       // ferma l'invio vero del modulo
    const name = document.querySelector('#name').value;
    const seats = document.querySelector('#seats').value;
    const message = document.querySelector('#form-message');
    message.textContent = `Thank you, ${name}! ${seats} spot(s) saved. (Demo only: nothing was sent.)`;
    form.reset();                                 // svuota i campi
  });
}