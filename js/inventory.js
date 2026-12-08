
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
function groupByCategory(items) {
  const result = {};

  items.forEach((item) => {
    const category = item.category;

    // 1. If the category key doesn't exist yet, create an empty array for it
    if (!result[category]) {
      result[category] = [];
    }

    // 2. Push the current item into that category's array
    result[category].push(item);
  });

  return result;
}

const inventory = [
  { id: 1, name: "Laptop", category: "electronics", price: 1000, stock: 5 },
  { id: 2, name: "Mouse", category: "electronics", price: 20, stock: 50 },
];
console.log(groupByCategory(inventory));