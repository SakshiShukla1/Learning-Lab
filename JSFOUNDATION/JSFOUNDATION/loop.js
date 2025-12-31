// // for loop : keyword terminationbody of loop
// // while loop :  

// for( let i = 1; i<=10; i++){
//     if(i%2 === 0){

//         console.log("Hello ," , i);
//     }else{
//         console.log("sorry its a odd one.")
//     }
// }

// for(let i=1; i <= 30; i++){
//     if(i % 2 != 0){

//         console.log("Hwllo odd");

//     }else{
//         console.log("Its an even one.");
//     }
// }

let sum = 0;
for(let i=1; i<=10; i++){
    sum+=i;
}
console.log(sum);

// write a "while" loop that counts down from 5 to 1 and stores the number inan array "countdown".
let arr = [];
let i = 5;

while(i>0){
    arr.push(i);
    i--;
}

console.log(arr);


// let coffeecol = ['mocha' , 'latte' , 'ice americno' , 'espresso'];
// let coff ;

// do{
//     coff = prompt("enter your fav coffee");
//     if(coff !== "stop"){

//         coffeecol.push(coff);
//     }

// }
// while(coff !== "stop");

let a =1;
let total = 0;

do{
    total += a;
    a++;

}while(a <=3);

console.log(total);

let array = [2,4,6];
let multiply=[];
for(let i = 0;i<array.length; i++){
   mult = array[i] * 2;
   multiply.push(mult);
                    ;
}

console.log(multiply);

let city = ["paris" , "tokyo" , "mewyork","india"];
let citylist = [];
for(let c = 0; c< city.length; c++){
    const mycity = city[c];
    citylist.push(mycity);
}
console.log(citylist);



