let numorstring;
numorstring=10;
numorstring = "nitesh"

type NumOrStr = number | string  // union of types

let sdf:NumOrStr =10;
sdf= "Nitesh";


function fun(a: number | string){
    return a
}

fun(10);
fun("a");


type Move = "up" | "down" | "left" | "right";
type Status = "200" | "300" | "400" | "500";
type Role = "admin" | "user" 

function play(m:Move){
    console.log("play" + m)
}

play("up")