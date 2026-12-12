let scores = [90,75,30]
for (let score of scores)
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
const temperatures = [30,20,60]
for( const temperature of temperatures) { 
if(temperature<=15){
    console.log("cold")


}
else if (temperature>=15) {
    console.log("warm")


}
else if (temperature>=50) {
    console.log("very hot")
}
}
// even and odd number checker
let numbers = [12,33,90]
for(let number of numbers){
if ( number %2 === 0) {
    console.log("its and even number")

}
else{
    console.log("its an odd number")
}
}
// password lenght checker
const passwords = [" hello", "sunshine23", "porksty"]
for (const password of passwords){ 
if(password.length>=8){
console.log("password okay")
}
else if(password.length<8) {
    console.log("password too short")
}
}

// ticket age checker
const ages = [8, 20, 70]

for (const age of ages) {
  if (age < 12) {
    console.log(`${age}: $5`)
  } else if (age < 65) {
    console.log(`${age}: $10`)
  } else {
    console.log(`${age}: $7`)
  }
}