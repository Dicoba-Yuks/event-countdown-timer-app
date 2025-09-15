document.addEventListener('DOMContentLoaded', function() {
    // Get all the necessary elements from the HTML
    const eventDateInput = document.getElementById('event-date');
    const startButton = document.getElementById('start-button');
    const countdownElement = document.getElementById('countdown');
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');

    let countdownInterval;

    /*
    Inti dari aplikasi, ungsi ini dipanggil saat tombol "Start" diklik
    */
    function startCountdown() {
        
        /*
        mengambil nilai dari input, membuatnya menjadi objek Date, 
        dan mengubahnya menjadi milidetik (.getTime()). 
        Ini adalah format yang mudah dihitung
        */
        const eventDate = new Date(eventDateInput.value.replace('T', ' ')).getTime();

        if (isNaN(eventDate)) {
            alert("Please enter a valid date and time.");
            return;
        }

        // Clear any existing interval
        clearInterval(countdownInterval);

        /*
        Fungsi JavaScript yang akan menjalankan kode di dalamnya setiap 1000 milidetik (1 detik). 
        Ini membuat hitungan mundur diperbarui secara real-time
        */
        countdownInterval = setInterval(function() {
            const now = new Date().getTime(); /* Mengambil waktu saat ini dalam milidetik */
            const distance = eventDate - now; /* Menghitung selisih waktu antara tanggal acara dan waktu sekarang */

            // If the countdown is over, stop the timer
            if (distance < 0) {
                clearInterval(countdownInterval);
                countdownElement.innerHTML = "<h2>The event has started!</h2>";
                return;
            }

            // Calculate time units
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Display the result with leading zeros
            daysElement.textContent = days.toString().padStart(2, '0');
            hoursElement.textContent = hours.toString().padStart(2, '0');
            minutesElement.textContent = minutes.toString().padStart(2, '0');
            secondsElement.textContent = seconds.toString().padStart(2, '0');

        }, 1000); // Update every 1 second
    }

    // Add event listener to the start button
    startButton.addEventListener('click', startCountdown);
});