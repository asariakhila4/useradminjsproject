async function displayData(){
    let res=await fetch("http://localhost:3000/paradise")
    try {
        if(!res.ok){
            throw new Error("something went wrong");
            
        }
        let data=await res.json()
        show(data)
    } catch (error) {
        console.log(error.message)
    }
    async function show(data){
         let container = document.getElementById("container")
    let item = document.createElement("div")
    item.innerHTML = data.map(paradise => {
        return `
        
        <p>Name : ${paradise.name}</p>
        <img src='${paradise.image}'>
        `
    }).join("")

    container.append(item)
    }
}
displayData()