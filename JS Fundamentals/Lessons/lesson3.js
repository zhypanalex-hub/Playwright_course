// Objects and Arrays 

//object - (Object is an entity that can hold multiple values at the same time)
var customer = {
    firstName: 'John',
    lastName: 'Smith',
    cars: ["volvo", "Toyota", "Tesla"] 
}
// Dot notation
customer.firstName = "Mike"

// Bracket notation
customer['lastName'] = "Silver"
console.log(customer.firstName, customer.lastName)

// arrays - (Array is another type of the entity, which is a list of items that you want to save)
var car = ["volvo", "Toyota", "Tesla"] 
car[1] = "BMW" // if we want ro replace the value for car 1 Toyota to BMW
console.log(car[1]) // 0,1,2 - it is an index
console.log(customer.cars[0])