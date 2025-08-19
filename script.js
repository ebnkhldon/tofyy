// Check if the reveal button exists before adding the event listener
const revealButton = document.getElementById('revealButton');
if (revealButton) {
    revealButton.addEventListener('click', function () {
        document.getElementById('message').classList.toggle('hidden');
    });
}

document.addEventListener('DOMContentLoaded', function () {
    const yesButton = document.getElementById('yesButton');
    const noButton = document.getElementById('noButton');
    const responseMessage = document.getElementById('responseMessage');
    const initialGif = document.getElementById('initialGif');
    const responseGif = document.getElementById('responseGif');

    if (yesButton && noButton) {
        yesButton.addEventListener('click', function () {
            handleResponse('yes');
        });

        noButton.addEventListener('click', function () {
            handleResponse('no');
        });
    }

    function handleResponse(response) {
        let message, gifUrl;
        if (response === 'yes') {
            message = "YAAAAAAAAAAAAAAAAAAY 💖";
            gifUrl = "https://media1.tenor.com/m/gRnRdgBucm8AAAAC/puuung-kiss-puuung.gif"; // Happy GIF
        } else {
            message = "well i feel better saying how i feel,<br> no matter how it went.<br> GG go next O_O";
            gifUrl = "https://media1.tenor.com/m/OaktDEoNS7YAAAAC/okaymon.giff"; // Okay GIF
        }
        initialGif.classList.add('hidden'); // Hide the initial GIF
        responseGif.src = gifUrl; // Set the new GIF URL
        responseGif.classList.remove('hidden'); // Show the response GIF
        responseMessage.innerHTML = `<p>${message}</p>`;
        responseMessage.classList.remove('hidden');
    }
});
