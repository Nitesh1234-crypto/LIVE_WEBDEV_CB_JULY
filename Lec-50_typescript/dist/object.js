"use strict";
//we use interface to give type to object
Object.defineProperty(exports, "__esModule", { value: true });
//1. using type literal
let user = {
    name: "Nitesh",
    age: 25,
    address: "delhi"
};
let user2 = {
    name: "prince",
    age: 20,
};
let user3 = {
    name: "deepmala",
    age: 22,
};
let user4 = {
    name: "raghav",
    address: "delhi"
};
function getName(u) {
    return u.name;
}
let username = getName(user3);
console.log(username);
let user5 = {
    address: "delhi",
    phone: 9999999999
};
let allUsers = [{ id: 1, name: "dfhdsf", email: "fsdjfs", phone: 999999 }, { id: 2, name: "dsfjskdf", email: "fsdjf", phone: 999999 }];
//# sourceMappingURL=object.js.map