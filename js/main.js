// ===== Cin Cin Club - main.js =====

// 1. DATA E ORA NEL TITOLO DELLA SCHEDA 
const now = new Date();
document.title = document.title + " | loaded on " + now.toLocaleDateString() + " at " + now.toLocaleTimeString();

// 2. PRENOTAZIONE FINTA

/* Calcola il totale di una prenotazione. */
function totalPrice(spots, price) {
  let total = spots * price;
  return total;
}

const form = document.querySelector('#booking-form');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();                      // ferma l'invio vero del modulo

    const name = document.querySelector('#name').value;
    const spots = parseInt(document.querySelector('#seats').value);
    const price = parseInt(form.dataset.price);
    const message = document.querySelector('#form-message');

    let total = totalPrice(spots, price);

    if (price === 0) {
      message.textContent = `Booking confirmed, ${name}! ${spots} free spot(s) saved. (Demo only: nothing was sent.)`;
    } else {
      message.textContent = `Booking confirmed, ${name}! ${spots} spot(s) × €${price} = €${total}. (Demo only: no payment taken.)`;
    }

    form.reset();
  });
}