function getDiscountRate(tier) {
  switch (tier) {
    case 'silver':
      return 0.05;
    case 'gold':
      return 0.1;
    case 'bronze':
      return 0;
    default:
      return 0;
  }
}
//console.log(getDiscountRate('silver'));

function stockLabel(stock) {
  if (stock === 0) {
    return 'Out of stock';
  } else if (stock > 0 && stock <= 5) {
    return 'Low stock';
  } else if (stock > 5 && stock <= 20) {
    return 'In stock';
  } else {
    return 'Plenty';
  }
}
function countInStock(list) {
  let count = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i] > 0) {
      count++;
    }
  }
  return count;
}
//console.log(countInStock([1, 0, 4, 6, 7]));

function findFirstOutOfStock(list) {
  for (let i = 0; i < list.length; i++) {
    if (list[i] === 0) {
      return list[i];
    }
  }
  return null;
}
//console.log(findFirstOutOfStock([1, 3, 4, 0, 7]));

function printNamesExcept(list, category) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].category !== category) {
      console.log(list[i].name);
    }
  }
}

function sumQuantities(order) {
  let sum = 0;
  for (let i = 0; i < order.length; i++) {
    sum += order[i].qty;
  }
  return sum;
}
console.log(
  sumQuantities([
    { name: 'Pen', qty: 3 },
    { name: 'Notebook', qty: 2 },
    { name: 'Eraser', qty: 5 },
  ]),
);
function orderTotal(order, list) {
  var total = 0;

  for (var i = 0; i < order.items.length; i++) {
    var item = order.items[i];

    for (var j = 0; j < list.length; j++) {
      var product = list[j];

      if (item.id === product.id) {
        total += product.price * item.qty;
        break;
      }
    }
  }

  return total;
}
function countdownStock(n) {
  while (n >= 0) {
    if (n >= 1) {
      console.log(n);
    } else {
      console.log('Sold Out');
    }
    n--;
  }
}
function askUntilValid() {
  var num;

  do {
    var input = prompt('Enter a number between 1 and 10:');
    num = Number(input); // Convert the string from prompt() into a number
  } while (
    isNaN(num) ||
    num < 1 ||
    num > 10 ||
    input === null ||
    input.trim() === ''
  );

  return num;
}
function multiplicationTable(n) {
  for (let i = 1; i <= n; i++) {
    let row = '';
    for (let j = 1; j <= n; j++) {
      row += i * j + '\t';
    }
    console.log(row);
  }
}

function formatPrice(amount) {
  let str = String(amount);
  let formatted = '';
  let count = 0;

  for (let i = str.length - 1; i >= 0; i--) {
    formatted = str[i] + formatted;
    count++;

    if (count % 3 === 0 && i !== 0) {
      formatted = ', ' + formatted;
    }
  }

  return 'RWF ' + formatted;
}
function formatDate(dateString) {
  let month = [
    { 1: 'Jan' },
    { 2: 'Feb' },
    { 3: 'Mar' },
    { 4: 'Apr' },
    { 5: 'May' },
    { 6: 'June' },
    { 7: 'July' },
    { 8: 'Aug' },
    { 9: 'Sept' },
    { 10: 'Oct' },
    { 11: 'Nov' },
    { 12: 'Dec' },
  ];
  let date = dateString.split('-');
  let year = date[0];
  let monthIndex = parseInt(date[1]);
  let day = date[2];
  let monthName = month.find((m) => m[monthIndex])[monthIndex];
  return `${day} ${monthName} ${year}`;
}
function slugify(text) {
  let data = text.toLowerCase().trim().split(' ').join('-');
  return data;
}
function sumAll() {
  let sum = 0;
  for (let i = 0; i < arguments.length; i++) {
    sum += arguments[i];
  }
  return sum;
}
//console.log(sumAll(1, 2, 3, 4, 5));
function repeat(fn, times) {
  for (let i = 0; i < times; i++) {
    fn();
  }
  return '';
}
//console.log(repeat(() => console.log('Hello'), 3));
function applyToEach(list, fn) {
  let array = [];
  for (let i = 0; i < list.length; i++) {
    array.push(fn(list[i]));
  }
  return array;
}
//console.log(applyToEach([1, 2, 3, 4], (x) => x * 2));
function createIdGenerator(prefix) {
  var count = 5;

  return function () {
    count++;
    var formattedNumber = String(count).padStart(3, '0');
    return prefix + formattedNumber;
  };
}

var nextOrderId = createIdGenerator('O');
nextOrderId();
nextOrderId();

function makeCounter() {
  var count = 0;
  return {
    increment: function () {
      count++;
      return count;
    },
    decrement: function () {
      count--;
      return count;
    },
    getValue: function () {
      return count;
    },
  };
}

function once(fn) {
  var called = false;
  var result;
  return function () {
    if (!called) {
      called = true;
      result = fn.apply(this, arguments);
    }
    return result;
  };
}
console.log(once(() => console.log('Hello'))());
