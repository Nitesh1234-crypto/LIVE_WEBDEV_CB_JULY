//we use interface to give type to object

//1. using type literal
let user = {
    name:"Nitesh",
    age:25,
    address:"delhi"
}

let user2:{name:string,age:number} ={
    name:"prince",
    age:20,
   
   
}

//2. using interface
interface User {
    name:string,
    age?:number //optional
}

let user3 :User ={
    name:"deepmala",
    age:22,
    
}
let user4={
    name:"raghav",
    address:"delhi"
}

function getName(u:User):string{
    return u.name
}


let username:string = getName(user3)
console.log(username);

//3. using type keyword --> type keyword is used to create your own time using union

type NewUser ={
    address:string,
    phone: number
}

let user5:NewUser={
    address:"delhi",
    phone:9999999999
}


//List --> [{id:1,name:"",email:"",phone:999999},{},{},{}]

interface Users {
    id:number,
    name:string,
    email:string,
    phone:number
}

let allUsers: Users[] = [{id:1,name:"dfhdsf",email:"fsdjfs",phone:999999},{id:2,name:"dsfjskdf",email:"fsdjf",phone:999999}]