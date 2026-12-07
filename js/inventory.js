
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
