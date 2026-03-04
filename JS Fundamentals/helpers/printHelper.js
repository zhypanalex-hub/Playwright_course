
export function printAge(age){
    console.log(age)
}

export class CustomerDetails{

    printFirstName(firstName){
        console.log(firstName)
    }

    printLastName(lastName){
        console.log(lastName)
    }
}

class testName{

    printTestName(firstTestName){
        console.log(firstTestName)
    }
    
    /**
     *  This method will print the last name
     * @param {string} lastTestName 
     */
    printTestLastName(lastTestName){
        console.log(lastTestName)
    }
}

export const testName1 = new testName()