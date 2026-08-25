
const quote = document.getElementById("quote");
const author = document.getElementById("author");

const apiUrl = "https://dummyjson.com/quotes/random";

async function getQuote(url) {
    const repsonse = await fetch(url);
    let data = await repsonse.json();
    console.log(data);
    quote.innerHTML = data.quote;
    author.innerHTML = data.author;
}

getQuote(apiUrl);

const newQuoteBtn = document.getElementById("newQuoteBtn");
newQuoteBtn.addEventListener("click", () => {
    getQuote(apiUrl);
});

const copyBtn = document.getElementById("copyBtn");

copyBtn.addEventListener("click", () => {
    const textToCopy = `"${quote.innerText}" — ${author.innerText}`;

    navigator.clipboard.writeText(textToCopy)
        .then(() => {
            copyBtn.innerHTML = "Copied!";

            setTimeout(() => {
                copyBtn.innerHTML = '<img src="imgs7/copy.png"> Copy';
            }, 1500);
        })
        .catch((error) => {
            console.error("Failed to copy:", error);
        });
});