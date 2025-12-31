
let type = {
    keyboard: 206
};

let pc = {
    cpu:12,
    keyboard: 206,
    laptop: 'lenovo',
    __proto__: type
};

console.log(`type: ` , type.__proto__);
console.log(`pc: `, pc.__proto__);


//Another way
let tesla={
    driver:"AI"
};

let RolesRoyece = {
    royal: "seats"
};

Object.setPrototypeOf(tesla,RolesRoyece);
console.log(`tesla: ` , tesla);
console.log(`tesla: ` , Object.getPrototypeOf(tesla));
console.log(`rollesroyce: ` , RolesRoyece);
console.log(`Rolesroyce: ` , Object.getPrototypeOf(RolesRoyece));


