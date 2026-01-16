//1. Write a "for' loop that loops through the array ["green tea", "black tea", "chai", "oolong tea"]' and
//stops the loop when it finds ‘“chai"'.Store all teas before '"chai"' in a new array named ‘selectedTeas’.

let selectedTeas = [];
let myarray = ["green tea", "black tea", "chai", "oolong tea"];
for (let i = 0; i < myarray.length; i++) {
  if (myarray[i] == "chai") {
    break;
  }
  selectedTeas.push(myarray[i]);
}
console.log(selectedTeas);

//2. Write a "for loop that loops through the array ["London", “New York", "Paris", "Berlin"]' and skips "Paris".
//Store the other cities in a new array named | visitedCities

let visitedCities = [];
let mycities = ["London", "New York", "Paris", "Berlin"];
for (let i = 0; i < mycities.length; i++) {
  if (mycities[i] == "Paris") {
    continue;
  }
  visitedCities.push(mycities[i]);
}
console.log(visitedCities);

//3. Use a “for-of loop to iterate through the array "[1,2, 3, 4, 5]" and stop when the number ‘4° is found. |
//Store the numbers before ‘4° in an array named smallNumber
let smallNumber = [];
let numberArray = [1, 2, 3, 4, 5];
for (let num of numberArray) {
  if (num == 4) {
    break;
  }
  smallNumber.push(num);
}
console.log(smallNumber);

//4. Use a "for-of loop to iterate through the array ["chai", “green tea", “herbal tea", "black tea"] and
//skip "herbal tea"  Store the other teas in an array named preferredTeas
let preferredTeas = [];
let teas = ["chai", "green tea", "herbal tea", "black tea"];
for (let tea of teas) {
  if (tea == "herbal tea") {
    continue;
  }
  preferredTeas.push(tea);
}
console.log(preferredTeas);

//5. Use a "for-in" loop to loop through an object containing city populations. Stop the loop when the population of ‘"Berlin"' is |
//found and store all previous cities' populations in a new object named ‘cityPopulations'.
// let citiesPopulation = { "London": 8900000, "New York": 8400000, "Paris": 2200000, "Berlin": 3500000 }
let cityPopulations = {};
let citiesPopulation = {
  London: 8900000,
  "New York": 8400000,
  Paris: 2200000,
  Berlin: 3500000,
};
for (let city in citiesPopulation) {
  if (city == "Berlin") {
    break;
  }
  cityPopulations[city] = citiesPopulation[city];
}
console.log(cityPopulations);

//6. Use a for-in loop to loop through an object containing city populations.Skip any city with a population below 3 million and
// store the rest in a new object named largeCities.
// let worldCities = {
// "Sydney": 5000000,
// "Tokyo": 9000000,
// "Berlin": 3500000,
// "Paris": 2200000
// };

let largeCities = {};

let worldCities = {
  Sydney: 5000000,
  Tokyo: 9000000,
  Berlin: 3500000,
  Paris: 2200000,
};

for (city in worldCities) {
  if (worldCities[city] < 3000000) {
    continue;
  }
  largeCities[city] = worldCities[city];
}
console.log(largeCities);

//7. Write a ‘forEach loop that iterates through the array["earl grey", "green tea", "chai", "oolong tea"].
//Stop the loop when ‘"chai"' is found, and store all previous tea types in an array named ‘availableTeas'.
let TeaArray = ["earl grey", "green tea", "chai", "oolong tea"];
let availableTeas = [];
TeaArray.forEach((Tea) => {
  if (Tea == "chai") {
    return;
  }
  availableTeas.push(Tea);
});
console.log(availableTeas);

//8. Write a "forEach’ loop that iterates through the array ["Berlin", "Tokyo", "Sydney", "Paris"].
//Skip Sydney and store the other cities in a new array named traveledCities.

let myplace = ["Berlin", "Tokyo", "Sydney", "Paris"];
let traveledCities = [];
myplace.forEach((city) => {
  if (city == "Sydney") {
    return;
  }
  traveledCities.push(city);
});
console.log(traveledCities);

//9. Write a “for loop that iterates through the array = [12,5, 7, 91"]
//Skip the value 7 and multiply the rest by 2. Store the results in a new array named doubledNumbers
let array = [12, 5, 7, 91];
let doubledNumbers = [];
for (let i = 0; i < array.length; i++) {
  if (array[i] == 7) {
    continue;
  }
  doubledNumbers.push(array[i] * 2);
}
console.log(doubledNumbers);

//10. Use a 'for-of' loop to iterate through the array ["chai", “green tea", "black tea", "jasmine tea", "herbal tea" ]
//and stop when the length of the current tea name is greater than 10. Store the teas iterated over in an array named shortTeas
let mytea = ["chai", "green tea", "black tea", "jasmine tea", "herbal tea"];
let shortTeas = [];
for (let tea of mytea) {
  if (tea.length > 10) {
    break;
  }
  shortTeas.push(tea);
}
console.log(shortTeas);
