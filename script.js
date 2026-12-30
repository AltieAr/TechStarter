const maxSeats = 40;
const registered = 27;

const seatForm = document.querySelector("#seatForm");
const seatRequestInput = document.querySelector("#seatRequest");
const seatMessage = document.querySelector("#seatMessage");

console.log(seatForm);
console.log(seatRequestInput);
console.log(seatMessage);

function setStatus(message, type) {
    seatMessage.textContent = message;
    seatMessage.classList.remove("neutral", "success", "error");
    seatMessage.classList.add(type);
}


seatForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const rawValue = seatRequestInput.value;
    const requested = Number(rawValue);


    const remaining = maxSeats - registered;


    if (!Number.isInteger(requested) || requested <= 0) {
        setStatus("Masukkan jumlah kursi bulat lebih dari 0.", "error");
        return;
    }


    if (requested <= remaining) {
        setStatus(`Tersedia. Masih ada ${remaining} kursi.`, "success");
    } else {
        setStatus(`Tidak cukup. Sisa kursi hanya ${remaining}.`, "error");
    }
});


seatRequestInput.addEventListener("input", function () {
    setStatus("Nilai berubah. Tekan Cek Kursi untuk memeriksa.", "neutral");
});