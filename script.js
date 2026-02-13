// Function to handle button click events
function selectOption(option) {
    if (option === 'yes') {
        flashRainbowColors(function() {
            document.getElementById('question').style.display = 'none';
            displayCatHeart();
        });
    } else if (option === 'no') {
        document.getElementById('no-button').innerText = 'You sure?';

        var yesButton = document.getElementById('yes-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 2;
        yesButton.style.fontSize = newSize + 'px';
    } else {
        alert('Invalid option!');
    }
}

// Flash rainbow background
function flashRainbowColors(callback) {
    var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    var i = 0;

    var interval = setInterval(function() {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200);

    setTimeout(function() {
        clearInterval(interval);
        document.body.style.backgroundColor = '';
        if (callback) callback();
    }, 2000);
}

// Display the cat.gif initially
function displayCat() {
    var imageContainer = document.getElementById('image-container');

    var catImage = new Image();
    catImage.src = 'cat.gif';
    catImage.alt = 'Cat';

    catImage.onload = function() {
        imageContainer.appendChild(catImage);
    };
}

// Display the cat-heart.gif
function displayCatHeart() {
    var container = document.getElementById('image-container');
    container.innerHTML = '';

    var catHeart = new Image();
    catHeart.src = 'cat-heart.gif';
    catHeart.alt = 'Cat Heart';

    catHeart.onload = function() {
        container.appendChild(catHeart);

        // Hide buttons
        document.getElementById('options').style.display = 'none';

        // Show apology text
        document.getElementById("sorry-text").style.display = "block";

        // ❤️ Create floating hearts
        createHeartParticles();
    };
}

// ❤️ Floating heart particles
function createHeartParticles() {
    const container = document.body;

    for (let i = 0; i < 30; i++) {
        const heart = document.createElement("div");
        heart.innerHTML = "❤";
        heart.classList.add("heart");

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (Math.random() * 20 + 15) + "px";
        heart.style.animationDuration = (Math.random() * 2 + 3) + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
}

// Run on page load
displayCat();
