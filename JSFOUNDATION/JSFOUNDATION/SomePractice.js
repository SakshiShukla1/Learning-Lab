// //  // for loop with continue and break statements
// // let arr = ['macha', 'iced americano' , 'coldcoffee' , 'latte' , 'espresso'];
// // let selected = [];

// for(let i = 0; i < arr.length; i++){
//     if(arr[i] === "latte"){
//         // console.log(`Latte has found on index no: ` , i);
//         break;
//     }
//     selected.push(arr[i]);
 
// }
//  // console.log(selected);


// for(let i = 0; i < arr.length; i++){
//     if(arr[i] === "latte"){
//         continue;
//     }

//     selected.push(arr[i]);
// }
// // console.log(selected);


//for-of loop
// let city = ["paris", "tokyo" , "london" , "America"];
// let visited = [];

// // for (const visit of city) {
// //     if(visit === "America"){
// //         break;
// //     }
// //     visited.push(visit);
    
// // }
// // console.log(visited);

// for (const visit of city) {
//     if(visit === "london"){
//         continue;
//     }
//     visited.push(visit);
    
// }
// console.log(visited);


// for-in loop with objects

let citypop = {
    london: 70000000,
    paris: 12000000,
    berlin: 10000000,
    Austrelia: 3300000,
    "newyork": 3500000,

};

let citynewpop={};

// console.log(Object.keys(citypop));
// console.log(Object.values(citypop));

for (const  city  in citypop) {
    // console.log(city);
    // console.log(citypop[city]);
    if(city === "Austrelia"){
        break;
    }
    citynewpop[city] = citypop[city];
   
}

// console.log(citynewpop);

for (const pop in citypop) {
    if(citypop[pop] > 30000000){
        continue;
    }
    citynewpop[pop] = citynewpop[pop];
        
    
}
// console.log(citynewpop);

// forEach loop

let array = ["earl grey" , "green tea" , "chai" , "oolong tea"];
let availableteas = [];
array.forEach(function(tea) {
    if(tea === "chai"){
        return;
    }
    availableteas.push(tea);
    
    
});
// console.log(availableteas);

let cities = ["berlin" , "paris" , "London" , "korea" , "Australia"];
let stored = [];

cities.forEach(function(city){
    if(city === "korea"){
        return;
    }
    stored.push(city);
});

// console.log(stored);

let arr = [1,2,3,4,5,6,7,8];
let blankarr = [];
for(let i =  0; i < arr.length; i++){
    if(arr[i] === 7){
        continue;
    }
    blankarr.push(arr[i]*2);
}
// console.log(blankarr);

let arrays = ["herbel" ,"oolaong" , "jasmin" , "chai" , "greentea"];
let shortteas= [];

for (const tea of arrays) {
    if(tea.length > 6){
        break;
    }
    shortteas.push(tea);
}
console.log(shortteas);
