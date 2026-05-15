let text = "Please  locate where 'locate' occurs!";
let index = text.indexOf("locate", 10);
console.log(index)
let text2 = "Please locate where 'locate' occurs!";
let index2 = text2.lastIndexOf("locate", 20);
console.log(index2)
let text3 = "Please locate where 'locate' occurs!";
console.log(text3.search("locatee"))
console.log(text3.search(/Locate/i))
let text4 = "Hello world, welcome to the universe.";
console.log(text4.includes("world"));
console.log(text4.includes("world", 10));
let text5 = "Hello world, welcome to the universe.";
console.log(text5.startsWith("world", 6));
let text6 = "John Doe";
console.log(text6.endsWith("Doe"));