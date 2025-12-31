function* numGenerator(){
    yield 1;
    yield 2;
    yield 3;

}

let gen = numGenerator();
let genrtrs = numGenerator();

console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);

console.log(genrtrs.next().value);
console.log(genrtrs.next().value);

