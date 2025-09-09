const main = document.querySelector("#main-wrapper");

async function getPokemon(url) {

    let res = await fetch(url);
    let data = await res.json();
    main.innerHTML = ""; // slet alt DOM hvis der er noget
    const numberOfPokemons = data.count;
    const defaltOffset = 0
    const defaultLimit = 20;
    const { currentPage, totalPages } = getPageNumber(url, numberOfPokemons, defaltOffset, defaultLimit);
    // inset
    main.insertAdjacentHTML("beforeend", `<div class="pokemon-wrapper"></div>`);

    renderHeader(data, currentPage, totalPages);
    // map results to find all url
    let promises = data.results.map((pokemon) => getPokemonImgUrl(pokemon.url));

    await Promise.all(promises) // vent på at all fetch er kørt, alle promises er fulfilled
    pokemonDetail()
}

let url = "https://pokeapi.co/api/v2/pokemon";
getPokemon(url);

async function getPokemonImgUrl(url) {
    try {
        let res = await fetch(url);
        if (!res.ok) {
            throw new Error(`HTTP fejl: ${res.status} ${res.statusText}`);
        }

        let data = await res.json();
        renderPokemon(data);

        return data // return a promises

    } catch (error) {
        console.log(new Error(error.massage));
    }
}
function getPageNumber(url, numberOfPokemons, defaltOffset, defaultLimit) {
    const params = new URL(url).searchParams;
    const offset = params.has("offset") ? Number(params.get("offset")) : defaltOffset;
    const limit = params.has("limit") ? Number(params.get("limit")) : defaultLimit;
    const currentPage = Math.floor(offset / limit) + 1; //
    console.log(`offset = ${offset}`);
    console.log(`limit = ${limit}`);
    console.log(`Page = ${offset} / ${limit} + 1 = ${offset / limit + 1}`);
    const totalPages = Math.ceil(numberOfPokemons / limit);
    // console.log(`Math.floor(offset / limit) + 1 = ${currentPage}`);

    return { currentPage, totalPages };
}

function renderPokemon(data) {
    const frontImageDefault1 = data.sprites.other["official-artwork"]["front_default"];
    // const frontImageDefault2 = data.sprites.front_default
    const pokermon = /*html*/ `
    <section class="pokemon" data-id=${data.id}>
        <figure>
           ${data.sprites.front_default
            ? `<img src="${frontImageDefault1}" loading="lazy"/>`
            : `<img src="../img/default-pokemon.jpg" loading="lazy" />`
        }
           
            <figcaption class="pokemon-caption">
                <h2 class="pokemon-title">${data.name}</h2>
                <a href="details.html?id=${data.id}" data-pokemon="pokemon" class="pokemon-link">SE MERE</a>
            </figcaption>
        </figure>
    </section>
    `
    main.querySelector(".pokemon-wrapper").insertAdjacentHTML("beforeend", pokermon);
}
function pokemonDetail() {
    const pokemonList = main.querySelectorAll("[data-pokemon]")
    pokemonList.forEach(elm => {
        elm.addEventListener("click", handlePokemonClick)
    })
}
function handlePokemonClick(event) {
    event.preventDefault()
    console.log(event.target);

}
function renderHeader(data, currentPage, totalPages) {
    const header = /*html*/ `
    <header class="header">
        <h1 class="header__title">POKEMONS</h1>
        <section class="header__sesction">
            <h2 class="header__subtitle">NUMBER OF POKEMONS: ${data.count} </h2>
            <h2 class="header__subtitle">PAGE:<span> ${currentPage}</span> of <span>${totalPages}</span> </h2>
            <ul class="nextprev">
                ${data.previous ? /*html*/ `<li><a href="${data.previous}">PREVIOUS</a></li>` : /*html*/ `<li>PREVIOUS</li>`}
                ${data.next ? /*html*/ `<li> <a href="${data.next}">NEXT</a></li>` : /*html*/ `<li>NEXT</li>`}
            </ul>
        </section>
    </header>
`;
    main.insertAdjacentHTML("afterbegin", header);

    handleNextPrevPage(data);
}

function handleNextPrevPage(data) {
    const nextprev = document.querySelector(".nextprev");
    nextprev.addEventListener("click", handleClick);
}

function handleClick(event) {
    event.preventDefault();
    const href = event.target.href;
    if (!href) return;
    getPokemon(href);
}
