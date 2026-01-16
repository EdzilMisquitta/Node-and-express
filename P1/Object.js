const UserDetail = {
  First_Name: "Raj",
  SurName: "Karan",
  age: 26,
  isWorking: true,
  "Full Name": "Raj Karan",
};

//Accessing the properties in javascript
console.log(UserDetail.First_Name);
console.log(UserDetail.age);
console.log(UserDetail.isWorking);

//Another way Accessing the properties using []
console.log(UserDetail["Full Name"]);

//Adding Properties
UserDetail.Car_Name = "BMW";
UserDetail.Salary = 1900000;
console.log(UserDetail);

//Object with function and Nested Object
const Company = {
  name: "TATA",
  Slogun: function CompanyMessage() {
    console.log("R TATA is the best CEO");
  },
  Company_Brands: ["Tata salt", "Tata Motor", "Tata INFRA", "Sport"],
  Compang_Salary_Role: {
    Tech_Lead: 190000,
    CEO: 1000000,
    CFO: 100000,
    "AI Eng": 100000,
  },
};
console.log(Company.Slogun());
//-------->Result (As console.log() need something should be returned from the function as the function does'nt return any thing it print undefined)
//R TATA is the best CEO
//undefined

console.log(Company.Company_Brands[2]);
console.log(Company.Compang_Salary_Role.CEO);

//Loop for Object
for (const key in object) {
  const element = object[key];
}
