let message: string = "Hello, TypeScript!";

//Create New Heading Element
let heading = document.createElement("h1");
heading.textContent = message;

//Append Heading to Body
document.body.appendChild(heading);

//Log Message to Console    
console.log(message);