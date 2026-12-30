// Declaring the important variables
const form = document.getElementById("search"); // The form element;
const input = document.querySelector(".search-box"); // The search box -> Further will be used to catch the input;

// Catching the input;
form.addEventListener("submit", (event) => {
    event.preventDefault(); // To prevent the page from refreshing;
    const query = input.value; // Stored the input;
    // console.log(query); |-> Just verifying if the functionlity worked or not!! 
})

