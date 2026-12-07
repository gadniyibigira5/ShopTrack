
function getInStock(list){
    let inStock = [];
    inStock = list.filter(product => product.stock > 0);
    return inStock;
}
