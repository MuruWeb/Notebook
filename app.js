let popupoverlay = document.querySelector(".popup-overlay")
let popupbox = document.querySelector(".popup-box")
let addpopupbutton = document.getElementById("popup-add-button")

addpopupbutton.addEventListener("click", function (event) {
    event.preventDefault()
    popupoverlay.style.display = "Block"
    popupbox.style.display = "Block"

}
)

let cancelpopup = document.getElementById("cancel-popup")
cancelpopup.addEventListener("click", function (event) {
    event.preventDefault()
    popupoverlay.style.display = "none"
    popupbox.style.display = "none"
})

// select container, addbook,addtitle,addauthor,adddescription,

let divcontainer = document.querySelector(".container")
let addbook = document.getElementById("add-book")
let addtitle = document.getElementById("book-title-input")
let addauthor = document.getElementById("book-author-input")
let adddescription=document.getElementById("short-discription-input")

addbook.addEventListener("click", function (event) {
event.preventDefault()
    let div = document.createElement("div")
    div.setAttribute("class", "book-container")
    div.innerHTML = `<h2>${addtitle.value}</h2>
                    <h3> ${addauthor.value}</h3>
                    <p>${adddescription.value}</P>
                    <button onclick="deletebook(event)">Delete</button>`
    divcontainer.append(div)

    popupoverlay.style.display = "none"
    popupbox.style.display = "none"

})

function deletebook(event)
{
    event.target.parentElement.remove()
}