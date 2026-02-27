let searchInput = document.getElementById("searchbar");
let resultDiv = document.querySelector(".result");
let addStock = document.getElementById("addstock");
let removeStock = document.getElementById("removestock");

let dw801 = [{name: "DW801 Angle Grinder", stock: 10}]
let b6100 = [{name: "6-100 Grinder", stock: 20}]
let cm4 = [{name: "CM4 marble cutter", stock: 30}]

addStock.addEventListener("click", () =>{
    if(searchInput.value === ""){
        alert("Please enter a product name to add stock.");
        return;
    }
    if(searchInput.value === "dw801"){
        dw801[0].stock += 1;
    }
    else if(searchInput.value === "6100"){
        b6100[0].stock += 1;
    }
    else if(searchInput.value === "cm4"){
        cm4[0].stock += 1;
    }
})
removeStock.addEventListener("click", () =>{
    if(searchInput.value === ""){
        alert("Please enter a product name to remove stock.");
        return;
    }
    else if(searchInput.value === "dw801" && dw801[0].stock > 0){
        dw801[0].stock -= 1;
    }
    else if(searchInput.value === "6100" && b6100[0].stock > 0){
        b6100[0].stock -= 1;
    }
    else if(searchInput.value === "cm4" && cm4[0].stock > 0){
        cm4[0].stock -= 1;
    }
})

searchInput.addEventListener("input", () =>{
    if(searchInput.value === "dw801"){
        resultDiv.style.display = "flex";
        resultDiv.style.justifyContent = "center";
        resultDiv.style.alignItems = "center";
        resultDiv.innerHTML = `DW801 Angle Grinder is ${dw801[0].stock > 0 ? "in stock" : "out of stock"} : ${dw801[0].stock}`;
    }
    else if(searchInput.value === "6100"){
        resultDiv.style.display = "flex";
        resultDiv.style.justifyContent = "center";
        resultDiv.style.alignItems = "center";
        resultDiv.innerHTML = `6-100 Grinder is ${b6100[0].stock > 0 ? "in stock" : "out of stock"} : ${b6100[0].stock}`;
    }
    else if(searchInput.value === "cm4"){
        resultDiv.style.display = "flex";
        resultDiv.style.justifyContent = "center";
        resultDiv.style.alignItems = "center";
        resultDiv.innerHTML = `CM4 marble cutter is ${cm4[0].stock > 0 ? "in stock" : "out of stock"} : ${cm4[0].stock}`;
    }
})