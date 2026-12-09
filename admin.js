async function fetchData() {
    let res = await fetch("http://localhost:3000/paradise")
    try {
        if (!res.ok) {
            throw new Error("something went wrong");

        }

        let data = await res.json()
        showData(data);
    } catch (error) {
        console.log(error.message)
    }

}

async function showData(data) {
    let container = document.getElementById("container")
    let item = document.createElement("div")
    item.innerHTML = data.map((paradise) => {
        return `
           <p> Id : ${paradise.id}</p>
           <p>Name : ${paradise.name}</p>
           <button id='deletebtn${paradise.id}'>Delete</button>
           <button id='editbtn${paradise.id}'>Edit</button>
        `
    }).join("")
    container.appendChild(item)


    data.forEach(paradise => {
        let delbtn = document.getElementById(`deletebtn${paradise.id}`)
        let editbtn = document.getElementById(`editbtn${paradise.id}`)
        delbtn.onclick = () => {
            deleteData(paradise.id);
        }
        editbtn.onclick = () => {
            editData(paradise.id)
        }

    });




}

async function deleteData(id) {
    let res = await fetch(`http://localhost:3000/paradise/${id}`, { "method": "DELETE" })
    try {

        if (!res.ok) {
            throw new Error("something went wrong...");

        }
        alert("data deleted successfully...")

    } catch (error) {
        console.log(error.message)
    }

}

async function editData(id) {

    let paradiseId = document.getElementById("id")
    let paradiseName = document.getElementById("name")
    let image = document.getElementById("image")

    let res = await fetch(`http://localhost:3000/paradise/${id}`)
    try {
        if (!res.ok) {
            throw new Error("Data not getting into input fields");

        }
        let data = await res.json()
        studentId.value = data.id
        studentName.value = data.name
        image.value = data.image


    } catch (error) {
        console.log(error.message)
    }

}


async function saveData() {

    let paradiseId = document.getElementById("id").value
    let paradiseName = document.getElementById("name").value
    let image = document.getElementById("image").value
    let obj = {
        "name": paradiseName,
        "image": image
    }

    let stMethod = paradiseId ? "PUT" : "POST";
    const URL = paradiseId ? `http://localhost:3000/paradise/${paradiseId}` : "http://localhost:3000/paradise"

    let res = await fetch(URL, {
        "method": stMethod,
        "headers": {
            "Content-Type": "application/json"
        },
        "body": JSON.stringify(obj)
    })

    try {

        if (!res.ok) {
            throw new Error("Data not Updated");

        }

        alert("data updated successfully...")

    } catch (error) {
        console.log(error.message)
    }


}

document.addEventListener("DOMContentLoaded", fetchData)