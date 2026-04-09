let data;
let container = document.querySelector(".container")
async function call(){
    console.log("runned")
    let title = document.querySelector("#title")
    console.log(title.value)
    let api = await fetch(`http://www.omdbapi.com/?i=tt3896198&apikey=47c86213&t=${title.value}`)
    data = await api.json();
    console.log(data)

    if(data.Response != "False"){

        card = document.createElement("div")
        card.innerHTML = `
            <div class="container flex flex-wrap">
            <div class="card bg-gray-300 py-4 px-3 flex flex-col w-50 h-80 m-4 gap-2">
                <img class="w-40 h-40 cover" src="${data.Poster}" alt="">
                <h1 id="Title">Title: ${data.Title}</h1>
                <h2 id="body">Director: ${data.Director}</h2>
            </div>
        </div> `
        
        container.appendChild(card);
    }

}