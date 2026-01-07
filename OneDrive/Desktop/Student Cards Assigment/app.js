let form = document.getElementById("idForm")

form.addEventListener("submit", function (event) {
    event.preventDefault()

    let firstName = document.getElementById("fname").value
    let lastName = document.getElementById("lname").value
    let role = document.getElementById("role").value
    let idNum = document.getElementById("idnum").value
    let institute = document.getElementById("institute").value
    let photo = document.getElementById("photo").files[0]

    document.getElementById("cardName").innerText = "Name: " +
        firstName + " " + lastName
    document.getElementById("cardRole").innerText = "Role: " + role
    document.getElementById("cardId").innerText = "Id: " + idNum
    document.getElementById("cardInst").innerText = "Institute: " + institute
    document.getElementById("cardImg").src =
        URL.createObjectURL(photo)

    document.getElementById("card").style.display = "block"
    document.getElementById("idForm").style.display = "none"
    document.getElementById("container").style.display = "none"

})













