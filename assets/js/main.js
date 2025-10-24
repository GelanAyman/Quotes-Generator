var generateQuoteBtn = document.getElementById('generateQuoteBtn');
var quoteDiv = document.getElementById('quote');
var authorDiv = document.getElementById('author');

var quotesArr = [
    {
        "quote": "“Be yourself; everyone else is already taken.”",
        "author": "― Oscar Wilde"
    },
    {
        "quote": "“I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.”",
        "author": "― Marilyn Monroe"
    },
    {
        "quote": "“So many books, so little time.”",
        "author": "― Frank Zappa"
    },
    {
        "quote": "“A room without books is like a body without a soul.”",
        "author": "― Marcus Tullius Cicero"
    },
    {
        "quote": "“You only live once, but if you do it right, once is enough.”",
        "author": "― Mae West"
    },
    {
        "quote": "“Be the change that you wish to see in the world.”",
        "author": "― Mahatma Gandhi"
    },
    {
        "quote": "“If you tell the truth, you don't have to remember anything.”",
        "author": "― Maya Angelou"
    },
    {
        "quote": "““To live is the rarest thing in the world. Most people exist, that is all.”",
        "author": "― Oscar Wilde"
    },
    {
        "quote": "“A friend is someone who knows all about you and still loves you.”",
        "author": "― Elbert Hubbard"
    },
    {
        "quote": "“Always forgive your enemies; nothing annoys them so much.”",
        "author": "― Oscar Wilde"
    }
]
console.log('Arr length: ' + quotesArr.length);
console.log('-------------------------------');

var lastRandom = -1;

function generateQuote() {
    var randomNum;
    do {
        randomNum = Math.trunc(Math.random() * quotesArr.length);
    } while (randomNum === lastRandom);

    lastRandom = randomNum;

    console.log('RandomNum: ' + randomNum);
    quoteDiv.innerHTML = quotesArr[randomNum].quote;
    authorDiv.innerHTML = quotesArr[randomNum].author;
}

