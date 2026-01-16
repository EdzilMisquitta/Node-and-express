/*
Char ''
String " "
Number
BigInt
Boolean


------------------------------------------------------

undefine
null

NOTE:
(null===undefined) ---> false
(undefine==null)   ---> true
Boolean(undefined) ---> false
Boolean(null)      ---> false
Number(undefined)  ---> NaN
Number(null)       ---> 0
null == 0          ---> false
null >= 0          ---> true  ⚠️ (because null > 0)
undefined == 0     ---> false
undefined > 0      ---> false

--------------------------------------------------------

Object
Symbol
Array
nan --> not a number ----- > typeof is Number

-------------------------------------------------------------------

keywords used to declare variables

var -----> Can be redefined & re-assign
let -----> Can'nt be redefined & but can be re-assign
const ---> Can't be redefined & re-assign

*/
//------------------------------------------------------------------------------------------------

//String
let Name = "Raj Kum";

//Char (Can use "" to write but Better to use '')
let Alphabet = "R";

//Number

// Default numeric type
// Number.MAX_SAFE_INTEGER ---> 9007199254740991
let Age = 26; //----> Positive Integer
let Depth = -25000; //----> Negative Integer
let Price = 256.99; //----> Float / Double

//BigInt
// Can store integers larger than MAX_SAFE_INTEGER
let big = 9007199254740991n; //<------ VALUE_INTEGERn (n) Define that it is BigInt

//Boolean
let Flag = true;

//Array
let Data = ["raj", 27, true, 2.99];

//Object
let User = { name: "raj", age: 27, working: true, Balance: 2.99 };

//Array of object
let UsersData = [
  { name: "raj", age: 27, working: true, Balance: 2.99 },
  { name: "raj", age: 27, working: true, Balance: 2.99 },
  { name: "raj", age: 27, working: true, Balance: 2.99 },
];

//Undefined
let number; //-------> need to be give a value still after wards

//null
let amount = null; // ----------------> give by the user and null mean empty
