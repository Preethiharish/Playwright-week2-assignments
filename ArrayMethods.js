

let anvee=[28,"she","like","to","play"]
console.log("After pushed element : length is", anvee.push(2025))    // it addd the value on last and return the length
console.log(anvee)
console.log("deleted(using pop) element is", (anvee.pop()))            // it prints the deleted element
console.log(anvee)  
console.log("removed/shifted element is", anvee.shift())              // it removes first element and prints the removed element
console.log(anvee)  
console.log("after unshifted : element are", anvee.unshift("all","is","well") )// it adds the elements on start and returns length
console.log(anvee) 
console.log(anvee.includes("like",4))      // if it present or not (by index also possible) - it gives boolean value accord..
console.log(anvee.indexOf("to","play"))     //if gives index value (by index also possible) 
console.log("array converted to string using join :" , anvee.join("*"))
console.log(anvee.reverse())
console.log(anvee.sort())               // sorted the value using ascii order
