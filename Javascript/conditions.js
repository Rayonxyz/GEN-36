let score = 7
if( score>=90 ) {
    console.log(`you have an A`)

} 
else if ( score>=80) {
console.log("B")
}
else if (score>=70) {
    console.log("C")
}
else if (score>=60) {
    console.log("D")


}
else  {
    console.log("F")
}

// temperature
const temperature = 50
if(temperature<=15){
    console.log("cold")


}
else if (temperature>=15) {
    console.log("warm")


}
else if (temperature>=50) {
    console.log("very hot")
}

// even and odd number checker
let number = 32
if ( number %2 === 0) {
    console.log("its and even number")

}
else{
    console.log("its an odd number")
}

// password lenght checker
const password = " hello"
if(password.length>=8){
console.log("password okay")
}
else if(password.length<8) {
    console.log("password too short")
}