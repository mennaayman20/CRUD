var productNameInput = document.getElementById("productName");
var productPriceInput= document.getElementById("productPrice");
var productCategoryInput = document.getElementById("productCategory");
var productDescriptionInput = document.getElementById("productDescription"); 
var productImageInput = document.getElementById("productImage");
var searchInput=  document.getElementById("searchInput");
var btnAdd = document.getElementById("btnAdd");
var btnUpdate = document.getElementById("btnUpdate"); 
var currentIndex = 0;
var productList=[];


if(localStorage.getItem("productcontainer")!==null){
    productList=JSON.parse(localStorage.getItem("productcontainer"));
    displayData();
}


function addProduct(){
    var product={
name:  productNameInput.value,
price:  productPriceInput.value,
category: productCategoryInput.value,
description: productDescriptionInput.value,
image: productImageInput.files[0] ? `${productImageInput.files[0]?.name}`: "1.jpg",
    };

productList.push(product);
localStorage.setItem( "productcontainer" , JSON.stringify (productList));

displayData();
clearForm();
}

function displayData(){
var cartona="";
    for(var i=0; i < productList.length; i++){
cartona += createCols(i);
    }
document.getElementById("rowData").innerHTML = cartona;
}

function searchData(){
var term=searchInput.value;
var cartona="";
for(var i=0; i<productList.length; i++){
    if(productList[i].name.toLowerCase().includes(term.toLowerCase())){
        cartona+=createCols(i);
    }
}
document.getElementById("rowData").innerHTML=cartona;
}

function createCols(i){

    return`
   <div class="col">
    <div class="card h-100">
      <img height="150px" class="card-img-top" src="  ${productList[i].image}  " alt=" ${productList[i].name} " />
      <div class="card-body text-center">
        <span class="badge bg-info">ID: ${i + 1} </span>
        <h3 class="card-title h6">${productList[i].name} </h3>
        <div class="d-flex flex-column gap-2">
          <h4 class="card-text small">${productList[i].price} </h4>
          <h4 class="card-text small">  ${productList[i].category} </h4>
          <p class="card-text small">  ${productList[i].description} </p>
        </div>
      </div>

      <div class="card-footer text-center d-flex gap-2 justify-content-center">
        <button onclick="deleteItem( ${i} )" class="btn btn-outline-danger"><i class="fas fa-trash"></i></button>
        <button onclick="setUpdateInfo(${i})" class="btn btn-outline-warning"><i class="fas fa-edit"></i></button>
      </div>
    </div>
  </div>  
    `;
}


function deleteItem(index){
    productList.splice(index,1);
    localStorage.setItem("productcontainer", JSON.stringify(productList));
    displayData();
}



function clearForm(){
    productNameInput.value= null;
    productPriceInput.value=null;
    productCategoryInput.value=null;
    productDescriptionInput.value=null;
    productImageInput.value=null;

    productNameInput.classList.remove("is-valid");
    productPriceInput.classList.remove("is-valid");
    productDescriptionInput.classList.remove("is-valid");
    productCategoryInput.classList.remove("is-valid");
}

function setUpdateInfo(index){
currentIndex=index;

productNameInput.value=productList[index].name;
productPriceInput.value=productList[index].price;
productCategoryInput.value=productList[index].category;
productDescriptionInput.value=productList[index].description;

btnAdd.classList.add("d-none");
btnUpdate.classList.remove("d-none");
}

function updateData(){
var product={
    name: productNameInput.value,
    price: productPriceInput.value,
    category: productCategoryInput.value,
    description: productDescriptionInput.value,
    image: productImageInput.files[0] ? `${productImageInput.files[0]?.name}`: "1.jpg",
};

productList.splice(currentIndex,1,product);
localStorage.setItem("productcontainer" , JSON.stringify(product))

displayData();
clearForm();

btnAdd.classList.remove("d-none");
btnUpdate.classList.add("d-none");

}

function validationName(){
    var regex =/^[a-zA-Z][a-zA-Z0-9_-]{2,19}$/;
    var text=productNameInput.value;
    var msgName=document.getElementById("msgName");

    if(regex.test(text)){
        productNameInput.classList.add("is-valid");
        productNameInput.classList.remove("is-invalid");
        msgName.classList.add("d-none");
        return true;
    }else{
        productNameInput.classList.add("is-invalid");
    productNameInput.classList.remove("is-valid");
    msgName.classList.remove("d-none");
    return false;
    }
}

function validationPrice() {
    var regex = /^\d{1,10}(\.\d{1,2})?$/; // Regex to validate product price
    var text = productPriceInput.value;
    var msgPrice = document.getElementById("msgPrice");
  
    if (regex.test(text)) {
      // Valid input
      productPriceInput.classList.add("is-valid");
      productPriceInput.classList.remove("is-invalid");
      msgPrice.classList.add("d-none");
      return true;
    } else {
      // Invalid input
      productPriceInput.classList.add("is-invalid");
      productPriceInput.classList.remove("is-valid");
      msgPrice.classList.remove("d-none");
      return false;
    }
  }

  function validationCategory() {
    var regex = /^(mobile|tv|screens|electronic)$/; // Regex to validate product category
    var text = productCategoryInput.value;
    var msgCategory = document.getElementById("msgCategory");
  
    if (regex.test(text)) {
      // Valid input
      productCategoryInput.classList.add("is-valid");
      productCategoryInput.classList.remove("is-invalid");
      msgCategory.classList.add("d-none");
      return true;
    } else {
      // Invalid input
      productCategoryInput.classList.add("is-invalid");
      productCategoryInput.classList.remove("is-valid");
      msgCategory.classList.remove("d-none");
      return false;
    }
  }


  function validationDescription() {
    var regex = /^[\w\W\s]{3,150}$/; // Regex to validate product description
    var text = productDescriptionInput.value;
    var msgDescription = document.getElementById("msgDescription");
  
    if (regex.test(text)) {
      // Valid input
      productDescriptionInput.classList.add("is-valid");
      productDescriptionInput.classList.remove("is-invalid");
      msgDescription.classList.add("d-none");
      return true;
    } else {
      // Invalid input
      productDescriptionInput.classList.add("is-invalid");
      productDescriptionInput.classList.remove("is-valid");
      msgDescription.classList.remove("d-none");
      return false;
    }
  }

