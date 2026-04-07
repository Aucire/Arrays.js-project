//DECLARE OUR ARRAY
let product=["Laptop","Phone","Headphones","Monitor"];
//Function to display first item in our array
(product=>{
    console.log(product[0]);
    
})(product);

//Function to add an item to our array
const addNewProduct=product=>{
    product.push("Wireless Mouse");
}
addNewProduct(product);
console.log(product);

//Function to update Headphones to Airpods
const updateProduct=function(product){
    product.splice(2,1,"Airpods")
}
updateProduct(product);
console.log(product);

//Function to remove item at index[1]
function removeProduct(){
    product.splice(1,1)
}
removeProduct(product)
console.log(product);