// Syntax:

const promise = new Promise((resolve , reject) => {
    if(success){
        resolve("Done!");

    } else{
        reject("error!");
    }
});

// Consuming a Promise:

promise.then(result => console.log(result)).catch(error => console.log(error));

