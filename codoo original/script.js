// const activePage = window.location.pathname
// console.log(activePage);
// const navLinks = document.querySelectorAll('nav_links a').forEach(link => {
//   if(link.href(`${activePage}`)){

//   }
// // })
// var name = 'mubashir'
// var age = '18'
// var phoneNo = '03703757512'
// console.log(name, age, phoneNo);

// let name = 'mubashir'
// let age = '18'
// let phoneNo = "03703757512";
// console.log(name, age, phoneNo);

// const name = 'mubashir'
// const age = '18'
// const phoneNo = '03703757512'
// console.log(name, age, phoneNo);

// Array of products
// const products = [
//   { name: "Nike Shoes", image: "nike.jpg" },
//   { name: "Adidas Shoes", image: "adidas.jpg" },
//   { name: "Adidas Shoes", image: "adidas.jpg" }
// ];

// // Container and Template ko select kiya
// const productContainer = document.querySelector("#productContainer");
// const productTemplate = document.querySelector("#productTemplate");

// products.forEach((curProd) => {
//   // Destructuring
//   const { name, image } = curProd;

//   // Clone template
//   const productClone = document.importNode(productTemplate.content, true);

//   // Data fill karna
//   productClone.querySelector(".productName").textContent = name;
//   productClone.querySelector(".productImage").src = image;
//   productClone.querySelector(".productImage").alt = name;

//   // Page me add karna
//   productContainer.append(productClone);
// });

// const life = document.querySelector('.life')
// console.log(life)

// const lifeObj = {

//     name: 'Mubashir',
//     age: '18',
//     education: 'IX',
//     happy: 'u',
//     abusive: 'a'

// }

// const { name, age, education, happy, abusive }  = lifeObj

// const lifeText = `hello guy my name is ${name} and i am ${age} years old and i am study in
// class ${education} how are you g${abusive}ys brohter did you know i can solve any question
// i can easily solve in a seconds like if you give me ${num1} ${operation} ${num2}  and here you go this is the answer`;

// const span = document.createElement(`span`);
// span.innerHTML = `<h1>hello<h1>`;
// span.style = `color:red;font-size:20px;text-transform:uppercase;font-weight:100;font-family:tahoma;`;

// document.body.appendChild(span);

// fat arrow function me 'arguments' object keyword availabe nahi hota
/* fat arrow function ke sath agar aapko anonymous funtion laga na hai aur us 
anonymous function me koi argument pass karna hai tu funtion ke parameter me... 
lagana pare ga bilkul aise aur anonymous function me ; semi-colon lagana bohot ziada important
 hota hai warna kuch pata nahi chalega error par kaha hai -->
*/

// let fun1 = (...args) => {
//   Array.from(args).forEach(x => x);
//   console.log(args)
// };
// fun1('Mubashir', 18, 'XI',);

// ye ham anonymous funtion bana rahe hain without arrow function ke

// let fun2 = function (...args) {
//   args.forEach(x => {
//     console.log(x)
//   });
// }; fun2('Mubashir', 18, 'XI');

// ye ham anonymous funtion bana rahe hai without variable me dale

// (function (...args) {
//   Array.from(args).forEach((x) => console.log(x));
// })(
//   "Mubashir",
//   18,
//   "XI"
// );
/*ye ham anonymous function bana rahe hai without kisi variable me dale 
  aur fat arrow function ke sath*/

// ((...args) => {
//   console.log(args); // [1, 2, 3]
//   args.forEach((x) => console.log("Value:", x));
// })(1, 2, 3);

// const parent = document.querySelector('.parent');
// const childs = document.querySelectorAll('.Child');

// // let ArrayChild =  Array.from(childs)

// childs.forEach((child) => {
//   console.log(child.innerHTML =`this is child number : ${child.innerHTML}`)
// });

// document.firstElementChild();

// let inputField = document.createElement(`input`);
// let displayText = document.createElement(`h1`);
// document.body.appendChild(displayText);
// document.body.appendChild(inputField);

// let string = "";

// inputField.addEventListener("keypress", (e) => {
//   if (
//     inputField.value == "Enter" ||
//     inputField.value != "" ||
//     !isNaN(inputField.value)
//   ) {
//     string = eval(inputField.value);
//     displayText.innerHTML = string;
//   }
  
//   else if (isNaN(inputField.value)) {
//     displayText.innerHTML = `plz enter a valid number you type an alphabet ${e.key}`;
//   }
    
//   else if (inputField.value == "") {
//     displayText.innerHTML = `plz enter a number`;
//   }
// });


// const str = 'hello';

// let result = Array.from(str);

// console.log(result)

// life.innerHTML = lifeText;

// console.log(lifeText);


const parent = document.querySelector('.parent');
const Child = document.querySelectorAll('.Child');

parent.addEventListener('keypress', (e) => {
  if (e.key == 'ArrowUp') {
    Child.style.nth-Child(2)
  }

})



