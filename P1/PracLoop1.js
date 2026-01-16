//. Write  ‘while" loop that calculates the sum of all numbers from 1 to 5 and stores the result in a variable
let sum = 0;
let count = 1;
while (count <= 5) {
  sum = sum + count;
  count++;
}
console.log(sum);

//2. Write a ‘while’ loop that counts down from 5 to 1 and stores the numbers in an array named ‘countdown.
let count1 = 5;
let countdown = [];
while (count1 >= 1) {
  countdown.push(count1);
  count1--;
}
console.log(countdown);

//3. Write a do while Loop that prompts a user to enter their favorite tea type until they enter "stop".
//Store each tea type in an array named teaCollection

// let teaCollection = [];
// let flag = true;
// let userinput = "";
// do {
//   //   userinput = ("Enter a tea Name");
//   if (userinput != "stop") {
//     teaCollection.push(userinput);
//   }
// } while (userinput != "stop");
// console.log(teaCollection);

//4. Write a “do while loop that adds numbers from 1 to 3 and stores the result in a variable named ‘total’.
let total = 0;
let num = 1;
do {
  total = total + num;
  num++;
} while (num <= 3);
console.log(total);

//5. Write a for loop that multiplies each element in the array [2, 4, 6] by 2 and stores the results in a new
//array named multipliedNumber'.
let myarray = [2, 4, 6];
let newarray = [];
let multipliedNumber = 0;
for (let i = 0; i < myarray.length; i++) {
  let x = myarray[i] * 2;
  newarray.push(x);
}
console.log(newarray);

//6. Write a "for' loop that lists all the cities in the: array ["Paris", "New York", "Tokyo", "London"] and
//stores each city in a new array named citylist.
let cities = ["Paris", "New York", "Tokyo", "London"];
let citylist = [];
for (let i = 0; i < cities.length; i++) {
  citylist[i] = cities[i]; //-----> way1
  citylist.push(cities[i]); //-----> way2
}
console.log(citylist);
