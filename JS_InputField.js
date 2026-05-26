// Select elements
const input = document.getElementById('animeInput');
const button = document.getElementById('addBtn');
const list = document.getElementById('animeList');

// Function to add a new anime
function addAnime() {
    const animeTitle = input.value.trim();

    if (animeTitle !== "") {
        // 1. Create a new <li> element
        const newLi = document.createElement('li');
        
        // 2. Set the text content
        newLi.textContent = animeTitle;
        
        // 3. Append to the <ul>
        list.appendChild(newLi);
        
        // 4. Clear the input
        input.value = "";
        input.focus();
    } else {
        alert("Please enter a title, Senpai!");
    }
}

// Event Listener for Click
button.addEventListener('click', addAnime);

// Allow "Enter" key to add items too
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addAnime();
    }
});