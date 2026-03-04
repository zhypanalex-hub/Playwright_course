// Loops

// console.log('Hello World')
// console.log('Hello World')
// console.log('Hello World')
// console.log('Hello World')
// console.log('Hello World')


// for(statement1; statement2; statement3) {
    // statement1 - What we want to start the loop with
    // statement2 - How long do we want to run our loop and when we want to stop
    // statement3 - will define is what do we need to do after each cycle of the loop
// }

// for loop (for i loop)
for(let i=0; i<5; i=i+1){
   console.log('Hello World' +i) 
}

var cars = ["volvo", "Toyota", "Tesla"] 
// for of loop
for(let automobile of cars){ // C - some iterator, can be any name
    console.log(automobile)
    if(automobile == "Toyota"){
        break
    }
}
//ES6 syntax for each loop - more compact method for "Of loop"
cars.forEach(automobile => {
    console.log(automobile)
})

