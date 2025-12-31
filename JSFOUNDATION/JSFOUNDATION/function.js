function maketea(typeoftea){
    return `making ${typeoftea}`;
}
 let teaorder = maketea("lemon tea");
//  console.log(teaorder);

function coffeeordr(typeofcoffee){
    function order(){
        return `order confirmed for coffee`;
    }
    return order();
}
let orderconfirmation = coffeeordr("cold coffee");
// console.log(orderconfirmation);


//  arrow-function

const calculate = (price , quantity) => {
    return price*quantity;
}

let totalcost =  calculate( 234 * 100);
// console.log(totalcost);

//  first class function(higher order function)

function maketea(typeoftea){
    return `maketea: ${typeoftea}`;
}
 
function processTeaorder(teafun){
    return teafun("earl grey");
}

let order = processTeaorder (maketea);
// console.log(order);


function createtea(name){
    return function (teatype){
        return `making ${teatype} ${name}`;
    };
}

let teamaker = createtea("sakshi");
let result = teamaker("green tea");
console.log(result);