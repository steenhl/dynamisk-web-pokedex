const detailsWrapper = document.querySelector("#details-wrapper")
let url = "https://pokeapi.co/api/v2/pokemon"
console.log(detailsWrapper);

// get id
const search = window.location.search
const params = new URLSearchParams(search)
const id = params.get("id")
// 
let pokemonUrl = `${url}/${id}`
// console.log(pokemonUrl);

fetch(pokemonUrl)
    .then((respons) => respons.json())
    .then((data) => { displayPokemon(data) })

function displayPokemon(data) {
    const imgPath = data.sprites.other.dream_world.front_default
    console.log(data);
    const pokemon =/*html*/`
        <section class="pokemon">
            <figure>
                <img src="${imgPath}">            
                <figcaption>
                    <h1>${data.name}</h1>
                <figcaption>
            <figure>
        </section>
    `
    detailsWrapper.insertAdjacentHTML("beforeend", pokemon)

}