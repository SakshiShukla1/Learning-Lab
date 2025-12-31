// let name =["sakshi" , "shukla" , "saumya" , "shreyush"]
// console.log(name[3]);

// let cities = ["London" , "Tokyo" , "PAris" , "New york"];
// fav_city = cities[2];
 
let coffeetypes = ["espresso" , "coldcoffee" , "iced americano" , "cappuccino"];
console.log(coffeetypes);

//print a specific element
// coffeetypes[3] = "Mocha";
// console.log(coffeetypes);

// //add another one at the end of the array
// coffeetypes.push("hot coffee");

// console.log(coffeetypes);
//delete from end of the array
coffeetypes.pop();
console.log(coffeetypes);

//making the harddcopy of the given array
let hardcopy = [...coffeetypes];
coffeetypes.pop();
console.log(coffeetypes);
console.log(hardcopy); 
//another way of making hardcopy
let hardcopies = coffeetypes.slice();
console.log(hardcopies);

//merging two arrays
let europeancity = ["Paris" , "Rome"];
let asiancity = ["Tokyo" , "Bankok"];
let worldcity = europeancity.concat(asiancity);

console.log(worldcity);

//length
let citylength = worldcity.length;
let iscountry = worldcity.includes("Tokyo" , "India");
let iscountrys = worldcity.includes ("India");
console.log(iscountry);
console.log(iscountrys);
