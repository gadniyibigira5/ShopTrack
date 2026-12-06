var shopName = 'Gift Shop';
var openingYear = 1995;
var isOpen = true;
var manager = null;
var nextPromo;
var categoriesCount;
console.log(typeof shopName);
console.log(typeof openingYear);
console.log(typeof isOpen);
console.log(typeof manager);
console.log(typeof nextPromo);
function toNumber(value) {
  var res = Number(value);
  if (Number.isNaN(res)) {
    res = 0;
  }
  return res;
}
console.log(toNumber('15000'));
console.log(toNumber('15,000'));
console.log(toNumber(''));
console.log(toNumber(null));
console.log(toNumber('abc'));
console.log(toNumber(true));

function isEmpty(value) {
  return value === null ||
    value === undefined ||
    value === '' ||
    value === 0 ||
    value === false ||
    value.length === 0 ||
    Number.isNaN(value)
    ? true
    : false;
}
function explainComparisons() {
  console.log(0 == ''); // because both of them are falsy values, so they are considered equal in loose equality comparison
  console.log(0 === ''); // because one is a number and the other is a string, so they are not equal in strict equality comparison
  console.log(null == undefined); // because bothof them are falsy values, so they are considered equal in loose equality comparison
  console.log(null === undefined); // because one is and object and the other is undefined, so they are not equal in strict equality comparison
  console.log('5' * '2'); // when an operation is performed on two strings, JavaScript tries to convert them to numbers. In this case, both strings can be converted to numbers, so the multiplication is performed and the result is 10.
  console.log('5' + 2); // + can also be used to concatenate strings. In this case, the number 2 is converted to a string and concatenated with the string '5', resulting in the string '52'.
  console.log(typeof null); // it is object because of a bug in the language that has been preserved for backward compatibility. In JavaScript, null is considered an object type, even though it represents the absence of any object value.
  console.log(NaN == NaN); // NaN is not equal to anything, including itself. This is because NaN represents an undefined or unrepresentable value, and it is not considered equal to any other value, including itself.
  console.log(1 < 2 < 3); // because the first comparison 1 < 2 evaluates to true, which is then coerced to the number 1 in the second comparison, resulting in 1 < 3, which is true.
  console.log(3 > 2 > 1); // it is false because the first comparison 3 > 2 evaluates to true, which is then coerced to the number 1 in the second comparison, resulting in 1 > 1, which is false.
}
console.log(add(3, 5)); // it is 8 because the function declaration is hoisted to the top of its scope, so it can be called before it is defined.
function add(a, b) {
  return a + b;
}
//console.log(adding(3, 5));// throw an error because the function is defined as a function expression and is not hoisted like function declarations. Therefore, it cannot be called before it is defined.
const adding = function (a, b) {
  return a + b;
};
