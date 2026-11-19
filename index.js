import { Professor } from "./second_class.js";

let mass_teacher = [
    new Professor("Jane", 23, false, false), 
    new Professor("August", 83, true, true)
]

console.log(mass_teacher[0].show());
console.log(mass_teacher[1].show());
