

function outer(){
    let count = 0;
    
    return function inner(){
        count++;
        console.log(count);
    };
}

const counter = outer();
counter();

// inner() has access to the variable count even after outer() has finished executing.
// This happens because inner() closes over(remember) the count variable.

function out(){
    let increase = 1;

    return function inn(){
        increase++;
        console.log(increase);

    };

}

const increment = out();
increment();
