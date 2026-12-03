// TODO: Create a function called sum. The function will take in a parameter and
//lculate all the numbers from 0-> the parameter. You must check if the parameter is
// integer first before any calculation is made. If the parameter is not a number,
//turn a message stating, “The value passed is not a number”. You are NOT allowed to
//e methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Make sure
// test your code effectively.

if(typeof n !== 'number' || n % 1 !== 0) {
    return "the value is not a number or is not an integer"


} else if(n % 1 === 0) {
    let sum = 0;
    for(let i = 0; i <= n; i++) {
        sum += i;
    }
    return sum;
}
console.log(sum(5)); //output 15
console.log(sum(5.5)); 
console.log(sum("hello"));
console.log(sum(true));


// TODO: Create a function called ‘factorial’ that takes in a number as a parameter.
//e function will print the factorial of the entered number, e.g. factorial(4)->
4*3*2*1 //output 24

function factorial(n) {
    if(typeof n !== 'number' || n % 1 !== 0) {
        return "the value is not a number or is not an integer"


    } else if(n % 1 === 0) {
        let result = 1;
        for(let i = 1; i <= n; i++) {
            result *= i;
        }
        return result;
    }
}
console.log(factorial(4)); //output 24
console.log(factorial(5.5)); 
console.log(factorial("hello"));
console.log(factorial(true));

// TODO: Create a function called funkyMath . If this function is called with 2
//guments the function will subtract the first from the second. If the function is called
//th 3 arguments it will add all 3 numbers together. If the function is called with 4
//guments it will add together argument 1 and 2 , 3 and 4 separately. Then divide
//em accordingly, eg funkyMath(8,2,3,5)-> 8+2 divided by 3+5-> 10/8 //output 1,25

function funkyMath() {
    if (arguments.length === 2) {
        return arguments[1] - arguments[0];
    } else if (arguments.length === 3) {
        return arguments[0] + arguments[1] + arguments[2];
    }else if (arguments.length === 4) {
        let sum1 = arguments[0] + arguments[1];
        let sum2 = arguments[2] + arguments[3];
        return sum1 / sum2;


    }
     console.log("Invalid number of arguments");
     console.log("Please provide 2, 3, or 4 arguments.");
     console.log("Example usage: funkyMath(8, 2) or funkyMath(1, 2, 3) or funkyMath(8, 2, 3, 5)");



}
// TODO: Create a loop that will remove all the odd numbers from the array and add
//themo a new array. Use the current array [1, 2 , 33, 45, 6,44].
//Bonus: Make sure to arrange them from smallest to biggest.()

const numbers = [1, 2, 33, 45, 6, 44];
const oddNumbers

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        oddNumbers.push(numbers.splice(i, 1)[0]);
    }
}
oddNumbersrt((a, b) => a - b);
cosole.log("numbers:", numbers);
console.log("oddNumbers:", oddNumbers);

// TODO: Create an object called ‘me’ with properties of first name, last name, age,
// favourite colour, dream car
const me = {
    firstName: "wandiswa",
    lastName: "Madhlala"
    age: 24,
    favouriteColour: "yellow",
    dreamCar: "ford mustang"
};



// TODO: Create and add a new property and value of ‘favourite food’ to the object.

me.favouriteFood = "steamed bread and beans";

// TODO: . Now delete the age property from the object.
delete me.age;


