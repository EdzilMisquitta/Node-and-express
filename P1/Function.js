//1. Write a function named makeTea' that takes one parameter, typeOfTea', and returns a string like
//"Making green tea"' when called with "green tea"'. Store the result in a variable named teaOrder.
function makeTea(TeaName) {
  return `Making ${TeaName}`;
}
let teaOrder = makeTea("Green tea");
console.log(teaOrder);

// 2. Create a function named orderTea that takes one parameter, teaType'. Inside this function, create
// another function named confirmOrder that returns a message like "Order confirmed for chai"'.
// Call ‘confirmOrder' from within ‘orderTea' and return the return.
function orderTea(teaType) {
  function confirmOrder() {
    return "Order confirmed for chai";
  }
  return confirmOrder();
}
let confirmOrder = orderTea("Green Tea");
console.log(confirmOrder);

//3. Write an arrow function named calculateTotal  that takes two parameters: price and quantity. The
//function should return the total cost by multiplying the ‘price’ and ‘quantity.
//Store the result in a variable named totalCost'.
() => {}; //------------------>way1 (Arrow Function or Anonymous Function)
function name() {} //--------->way2 (Normal Function)
const year = () => {}; //----->way3 (Arrow Function With Naming Return collector)

const calculateTotal = (price, quantity) => {
  return price * quantity;
};
let totalCost = calculateTotal(10, 5);
console.log(totalCost);

//4. Write a function named processTeaOrder that takes another function, makeTea, as a parameter and calls it
//with the argument earl grey.Return the result of calling makeTea.
function makeTea(value) {
  return `makeTea: ${value}`;
}
function processTeaOrder(func) {
  return func("earl grey");
}
let order = processTeaOrder(makeTea);
console.log(order);

// 5. Write a function named createTeaMaker that returns another function. The returned function should take one
// parameter, teaType, and return a message like Making green tea Store the returned function in a variable named teaMaker and call it with green tea
function createTeaMaker() {
  return function (teaname) {
    return `making ${teaname}`;
  };
}
const teamaker = createTeaMaker();
const result = teamaker("green tea");
console.log(result);
