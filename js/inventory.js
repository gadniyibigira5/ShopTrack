
function getInStock(list){
    let inStock = [];
    inStock = list.filter(product => product.stock > 0);
    return inStock;
}
function getLowStock(list, threshold = 5){
    let lowstock=[];
    lowstock = list.filter(product => product.stock > 0 && product.stock <= threshold);
    return lowstock;
}

function findById(list, id){
    let product=list.filter(product=>product.id===id);
    if(product.length > 0){
        return product[0];
    }
    return null;
}
function getNames(list){
    let names=list.map(product=>product.name);
    return names;

}
function totalInventoryValue(list){
    let total=list.reduce((acc, product) => acc + (product.price * product.stock), 0);
    return total;
}
