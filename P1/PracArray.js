///* 1. Declare an array named ‘teaFlavors' that contains the strings ‘green tea"', ‘"black tea"', and '"oolong tea".
// ® Access the first element of the array and store it in a variable named ‘firstTea'.
let teaFlavors = ["green tea", "black tea", "oolong tea"];
let firstTea = teaFlavors[0];
console.log(firstTea);

//2. Declare an array named ‘cities’ containing‘“London"', ‘"Tokyo"', ‘"Paris"', and ‘"New York"'.
//Access the third element in the array and store it in a variable named ‘favoriteCity'.\
let cities = ["Tokyo", "Paris", "New York"];
let favoriteCity = cities[2];
console.log(favoriteCity);

//3. You have an array named ‘teaTypes® containing "herbal tea", "white tea", and "masala chai".
//Change the second element of the array to "jasmine tea",
let teaTypes = ["herbal tea", "white tea", "masala"];
teaTypes[1] = "jasmine tea";
console.log(teaTypes);

//4. Declare an array named "citiesVisited" containing "Mumbai"' and "Sydney".
//Add "Berlin" to the array using the push method.
let citiesVisited = ["Mumbai", "Sydney"];
citiesVisited.push("Berlin");
console.log(citiesVisited);

//5. You have an array named "teaOrders' with "chai", "iced tea", "matcha","earl grey"
//Remove the last element of the array using the ‘pop’ method and store it in a variable named "lastOrder".
let teaOrders = ["chai", "iced tea", "matcha", "earl grey"];
let lastOrder = teaOrders.pop();
console.log(lastOrder);
console.log(teaOrders);

//6. You have an array named ‘popularTeas’ containing "green tea", "oolong tea", "chai"
//Create a soft copy of this array named "softCopyTeas".
//A Soft copy get the ref of the original if any change in the original the soft copy will also change
let popularTeas = ["green tea", "oolong tea", "chai"];
let softCopyTeas = popularTeas;
popularTeas.pop();
console.log(softCopyTeas);

//7. You have an array named topCities’ containing "Berlin", "Singapore", "New York".
//Create a hard copy of this array named
let topCities = ["Berlin", "Singapore", "New York"];
let HardcopyCities = [...topCities];
topCities.pop();
console.log(HardcopyCities);

//8. You have two arrays: europeanCities containing "Paris" "Rome"  asianCities containing "Tokyo" and "Bangkok".
//Merge these two arrays into a new array named worldCities.
let europeanCities = ["Paris", "Rome"];
let asianCities = ["Tokyo", "Bangkok"];
let worldCities1 = [...europeanCities, ...asianCities]; //---->way1
let worldCities2 = europeanCities.concat(asianCities); //---->way2

console.log(worldCities1);
console.log(worldCities2);

//9. You have an array named 'teaMenu' containing "masala chai", "oolong tea", "green tea", and "earl grey".
//Find the length of the array and store it in a variable named "menulLength".
let teaMenu = ["masala chai", "oolong tea", "green tea", "earl grey"];
let menulLength = teaMenu.length;
console.log(menulLength);

//10. You have an array named cityBucketlList containing "Kyoto", "London", "Cape Town","Vancouver".
//Check if "London" is in the array and store the result in a variable named isLondonInList.
let cityBucketlList = ["Kyoto", "London", "Cape Town", "Vancouver"];
let isLondonInList = cityBucketlList.includes("London");
console.log(isLondonInList);
