const characters = [
  { name: "Boruto", anime: "Boruto", rank: 1 },
  { name: "Gin", anime: "Bleach", rank: 2 },
  { name: "Light", anime: "Death Note", rank: 3 },
  { name: "Ayanokoji", anime: "Classroom of the Elite", rank: 4 },
  { name: "Geto", anime: "Jujutsu Kaisen", rank: 5 },
  { name: "Lelouch", anime: "Code Geass", rank: 6 },
  { name: "Shadow", anime: "The Eminence in Shadow", rank: 7 },
  { name: "Sasuke", anime: "Naruto", rank: 8 },
  { name: "Urahara", anime: "Bleach", rank: 9 },
  { name: "Wang Ling", anime: "The Daily Life of the Immortal King", rank: 10 },
  { name: "Johan", anime: "Monster", rank: 11 },
  { name: "Anos", anime: "The Misfit of Demon King Academy", rank: 12 },
  { name: "Sung Jin-Woo", anime: "Solo Leveling", rank: 13 },
  { name: "Eren Yeager", anime: "Attack on Titan", rank: 14 },
  { name: "Inosuke", anime: "Demon Slayer", rank: 15 }
];
const container = document.querySelector('.list');
const search = document.querySelector('.search');
const sort = document.querySelector('.sort');
let currentQuery = "";      
let currentSort = "rank";   
const favoritesBox = document.querySelector('.favorites');
const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
function saveFavorites() {
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

function renderFavorites() {
  favoritesBox.innerHTML = "";

  favorites.forEach(function (favorite, index) {
    const div = document.createElement('div');
    div.className = 'card';
    div.textContent = favorite.name + ' - ' + favorite.anime + ' - ' + favorite.rank;

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Убрать';
    removeBtn.addEventListener("click", function () {
      favorites.splice(index, 1);   
      saveFavorites();              
      renderFavorites();            
    });

    div.append(removeBtn);
    favoritesBox.append(div);
  });
}

function update() {
  let result = characters.filter((character) => character.name.toLowerCase().includes(currentQuery));

  if (currentSort === "rank") {
  result.sort((a, b) => a.rank - b.rank);
} else if (currentSort === "name") {
  result.sort((a, b) => a.name.localeCompare(b.name));
} else {
  result.sort((a, b) => a.anime.localeCompare(b.anime));
  }
  
  renderCharacters(result);
}

search.addEventListener("input", function () {
  currentQuery = search.value.trim().toLowerCase();
  update();
});

function renderCharacters(list) {
  container.innerHTML = "";

  list.forEach(function (character) {
    const div = document.createElement('div');
    div.className = 'card';
    div.textContent = character.name + ' - ' + character.anime + ' - ' + character.rank;
    const addBtn = document.createElement('button');
    addBtn.textContent = 'Избранное';

    addBtn.addEventListener("click", function() {
      const already = favorites.some((favorite) => favorite.name === character.name );
      if (already) return;
      
      favorites.push(character);
      saveFavorites();
      renderFavorites();
    });
    
    div.append(addBtn);
    container.append(div);
  });
}

sort.addEventListener("change", function () {
  currentSort = sort.value;
  update();
});

update();   

renderFavorites();
