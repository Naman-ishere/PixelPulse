// Declaring the important variables
const form = document.getElementById("search"); // The form element;
const input = document.querySelector(".search-box"); // The search box -> Further will be used to catch the input;
let query;

// Catching the input;
form.addEventListener("submit", (event) => {
    event.preventDefault(); // To prevent the page from refreshing;
    query = input.value; // Stored the input;
    // console.log(query); |-> Just verifying if the functionlity worked or not!! 
})

// Searching for the image on Wikipedia Commons;
async function search(query) {
    const url = 
    "https://commons.wikimedia.org/w/api.php?action=query&generator=search" +
    "&gsrsearch=" + encodeURIComponent(query) +
    "&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url&iiurlwidth=300&format=json&origin=*";

    const res = await fetch(url);
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    console.log(data); 
}