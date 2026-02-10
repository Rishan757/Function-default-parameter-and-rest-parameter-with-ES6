
// Function default parameter
function myFunction(a,b = 30){return a * b};
let result = myFunction(5);

console.log(`The result is ${result}`);


// Function rest parameter
function miniNumber(x,y, ...z){
    console.log(`x = ${x}, y = ${y}, z = ${z}`);
}

miniNumber(20,30,40,50,60);

