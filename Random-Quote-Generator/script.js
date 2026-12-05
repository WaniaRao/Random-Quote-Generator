document.addEventListener("DOMContentLoaded", function () {

    var quotes = [
        { quote: "Believe in yourself and all that you are.", author: "Christian D. Larson" },
        { quote: "Dream big and dare to fail.", author: "Norman Vaughan" },
        { quote: "Every moment is a fresh beginning.", author: "T.S. Eliot" },
        { quote: "Stay hungry, stay foolish.", author: "Steve Jobs" },
        { quote: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
        { quote: "Great things take time.", author: "Unknown" },
        { quote: "Do what you can, with what you have.", author: "Theodore Roosevelt" },
        { quote: "Never stop learning.", author: "Unknown" },
        { quote: "Small steps lead to big changes.", author: "Unknown" },
        { quote: "Your only limit is your mind.", author: "Unknown" },
        { quote: "The secret of getting ahead is getting started.", author: "Mark Twain" },
        { quote: "Happiness depends upon ourselves.", author: "Aristotle" },
        { quote: "Everything you can imagine is real.", author: "Pablo Picasso" },
        { quote: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
        { quote: "Nothing will work unless you do.", author: "Maya Angelou" },
        { quote: "Be the energy you want to attract.", author: "Unknown" },
        { quote: "Make each day your masterpiece.", author: "John Wooden" },
        { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
        { quote: "Stars can't shine without darkness.", author: "Unknown" },
        { quote: "Success is the sum of small efforts.", author: "Robert Collier" },
        { quote: "The best way out is always through.", author: "Robert Frost" },
        { quote: "Create your own sunshine.", author: "Unknown" },
        { quote: "What we think, we become.", author: "Buddha" },
        { quote: "It always seems impossible until it's done.", author: "Nelson Mandela" },
        { quote: "The future depends on what you do today.", author: "Mahatma Gandhi" },
        { quote: "Keep your face always toward the sunshine.", author: "Walt Whitman" },
        { quote: "You are capable of amazing things.", author: "Unknown" },
        { quote: "Choose kindness whenever possible.", author: "Unknown" },
        { quote: "Fall seven times, stand up eight.", author: "Japanese Proverb" },
        { quote: "Wherever you go, go with all your heart.", author: "Confucius" },
        { quote: "Act as if what you do makes a difference. It does.", author: "William James" },
        { quote: "It is never too late to be what you might have been.", author: "George Eliot" },
        { quote: "Do one thing every day that scares you.", author: "Eleanor Roosevelt" },
        { quote: "If you can dream it, you can do it.", author: "Walt Disney" },
        { quote: "Turn your face toward the sun and the shadows fall behind you.", author: "Maori Proverb" },
        { quote: "Difficult roads often lead to beautiful destinations.", author: "Unknown" },
        { quote: "A little progress each day adds up to big results.", author: "Unknown" },
        { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
        { quote: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
        { quote: "Nothing is impossible. The word itself says I'm possible.", author: "Audrey Hepburn" },
        { quote: "Be so good they can't ignore you.", author: "Steve Martin" },
        { quote: "Believe in the beauty of your dreams.", author: "Eleanor Roosevelt" },
        { quote: "One day or day one. You decide.", author: "Unknown" },
        { quote: "Make your life a masterpiece; imagine no limitations.", author: "Brian Tracy" },
        { quote: "The journey of a thousand miles begins with one step.", author: "Lao Tzu" },
        { quote: "Stay close to anything that makes you glad you are alive.", author: "Hafez" },
        { quote: "You don't have to be perfect to be amazing.", author: "Unknown" },
        { quote: "Do what is right, not what is easy.", author: "Unknown" },
        { quote: "Your potential is endless.", author: "Unknown" },
        { quote: "Be brave enough to be bad at something new.", author: "Unknown" },
        { quote: "Every accomplishment starts with the decision to try.", author: "John F. Kennedy" }
    ];

    var quoteText = document.getElementById("quote");
    var authorText = document.getElementById("author");
    var quoteCount = document.getElementById("quoteCount");
    var nextBtn = document.getElementById("nextBtn");
    var prevBtn = document.getElementById("prevBtn");
    var copyBtn = document.getElementById("copyBtn");
    var colorPalette = document.getElementById("colorPalette");

    var currentColor = "#79558f";
    var history = [0];
    var currentIndex = 0;
    var quotePool = [];

    function shuffleQuotes() {
        quotePool = [];

        for (var i = 0; i < quotes.length; i++) {
            if (history.indexOf(i) === -1) {
                quotePool.push(i);
            }
        }

        for (var j = quotePool.length - 1; j > 0; j--) {
            var randomPosition = Math.floor(Math.random() * (j + 1));
            var temp = quotePool[j];
            quotePool[j] = quotePool[randomPosition];
            quotePool[randomPosition] = temp;
        }
    }

    function showQuote(index) {
        quoteText.classList.add("changing");

        window.setTimeout(function () {
            quoteText.textContent = quotes[index].quote;
            authorText.textContent = "— " + quotes[index].author;
            quoteCount.textContent = String(history.length).padStart(2, "0") + " / " + quotes.length;
            quoteText.style.color = currentColor;
            quoteText.classList.remove("changing");
        }, 150);
    }

    function newQuote() {
        if (quotePool.length === 0) {
            if (history.length === quotes.length) {
                history = [];
            }
            shuffleQuotes();
        }

        var randomIndex = quotePool.pop();

        history = history.slice(0, currentIndex + 1);
        history.push(randomIndex);
        currentIndex = history.length - 1;
        showQuote(randomIndex);
    }

    function previousQuote() {
        if (currentIndex > 0) {
            currentIndex--;
            showQuote(history[currentIndex]);
        }
    }

    function changeColor(button) {
        currentColor = button.getAttribute("data-color");
        quoteText.style.color = currentColor;

        var colorButtons = colorPalette.querySelectorAll(".color-dot");
        for (var i = 0; i < colorButtons.length; i++) {
            colorButtons[i].classList.remove("active");
        }
        button.classList.add("active");
    }

    function copyQuote() {
        var textToCopy = quoteText.textContent + " " + authorText.textContent;

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(textToCopy)
                .then(function () { alert("Quote copied successfully!"); })
                .catch(function () { fallbackCopy(textToCopy); });
        } else {
            fallbackCopy(textToCopy);
        }
    }

    function fallbackCopy(text) {
        var textArea = document.createElement("textarea");
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();

        try {
            document.execCommand("copy");
            alert("Quote copied successfully!");
        } catch (error) {
            alert("Copy failed. Please copy the quote manually.");
        }

        document.body.removeChild(textArea);
    }

    nextBtn.addEventListener("click", newQuote);
    prevBtn.addEventListener("click", previousQuote);
    copyBtn.addEventListener("click", copyQuote);

    colorPalette.addEventListener("click", function (event) {
        var button = event.target.closest(".color-dot");
        if (button) {
            changeColor(button);
        }
    });

    shuffleQuotes();
    showQuote(0);
});
