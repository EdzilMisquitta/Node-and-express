//Implicit Type Conversion (Type Coercion)

//String
let String_Number = "5" + 2;
console.log(
  "The value is",
  String_Number,
  "and the type is",
  typeof String_Number
);

let userID = "Raj" + 2020;
console.log("The value is", userID, "and the type is", typeof userID);

let userFlag = "Sham" + true;
console.log("The value is", userFlag, "and the type is", typeof userFlag);

//
//Number
let Square = "5" * 5;
console.log("The value is", Square, "and the type is", typeof Square);

let ReturnPrice = "15" - 10;
console.log("The value is", ReturnPrice, "and the type is", typeof ReturnPrice);

let Cube = "2" ** 3;
console.log("The value is", Cube, "and the type is", typeof Cube);

let Division = 50 / "5";
console.log("The value is", Division, "and the type is", typeof Division);

//
//Equality
console.log("5" == 5);
console.log(null == undefined);
console.log(true == 1);
console.log(false == 0);

//Explicit Type Conversion

//String
let mynumber = 123;
let mystring = String(mynumber);
console.log("The value is", mystring, "and the type is", typeof mystring);

let myboolean = String(true);
console.log("The value is", myboolean, "and the type is", typeof myboolean);

let my_number = 9136728343;
let string_number = my_number.toString();
console.log(
  "The value is",
  string_number,
  "and the type is",
  typeof string_number
);

//Number
Number("123"); // 123
Number(""); // 0
Number(true); // 1
Number(false); // 0
Number(null); // 0
Number(undefined); // NaN

//Boolean
Boolean(1); // true
Boolean(0); // false
Boolean(""); // false
Boolean("hi"); // true
Boolean(null); // false
Boolean([]); // true
Boolean({}); // true

//STRING -> INTEGER
let textN = "123px";
let num = parseInt(textN);
console.log("The value is", num, "and the type is", typeof num);

let textF = "12.5px";
let float = parseFloat("12.5px");
console.log("The value is", float, "and the type is", typeof float);

//Object → JSON
JSON.stringify({ a: 1 });

//JSON → Object
JSON.parse('{"a":1}');
