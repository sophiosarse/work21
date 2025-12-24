// let user = { name: 'John' };
//
// let admin = user;
//
// admin.name = 'Pete';
//
// console.log(user.name);


// let a = {};
// let b = a;
//
// console.log( a == b );
// console.log( a === b );

// let a = {};
// let b = {};
//
// console.log( a == b );

// const user = {
//     name: "John"
// };
//
// user.name = "Pete"; // (*)
//
// console.log(user.name);

// let user = {
//     name: "John",
//     age: 30
// };
//
// let clone = {};
//
// for (let key in user) {
//     clone[key] = user[key];
// }
//
// clone.name = "Pete";
//
// console.log( user.name );

// let user = { name: "John" };
//
// let permissions1 = { canView: true };
// let permissions2 = { canEdit: true };
//
// Object.assign(user, permissions1, permissions2);
//
// console.log(user.name);
// console.log(user.canView);
// console.log(user.canEdit);


// let user = { name: "John" };
//
// Object.assign(user, { name: "Pete" });
//
// console.log(user.name);


// let user = {
//     name: "John",
//     age: 30
// };
//
// let clone = Object.assign({}, user);
//
// console.log(clone.name);
// console.log(clone.age);

// let user = {
//     name: "John",
//     sizes: {
//         height: 182,
//         width: 50
//     }
// };
//
// console.log( user.sizes.height );

// let user = {
//     name: "John",
//     sizes: {
//         height: 182,
//         width: 50
//     }
// };
//
// let clone = Object.assign({}, user);
//
// console.log( user.sizes === clone.sizes );
//
// user.sizes.width = 60;
// console.log(clone.sizes.width);


// let user = {
//     name: "John",
//     sizes: {
//         height: 182,
//         width: 50
//     }
// };
//
// let clone = structuredClone(user);
//
// console.log( user.sizes === clone.sizes );
//
// user.sizes.width = 60;
// console.log(clone.sizes.width);

// let user = {};
// user.me = user;
//
// let clone = structuredClone(user);
// console.log(clone.me === clone);

// let john = {
//     name: "John",
//     sayHi: function() {
//         console.log("Hi buddy!");
//     }
// };
//
// john.sayHi();

// let str = "Hello";
//
// console.log( str.toUpperCase() );

// let str = "Hello";
//
// str.test = 5;
//
// console.log(str.test);

// let billion = 1e9;
//
// console.log( 7.3e9 );

// let a = 0b11111111;
// let b = 0o377;
//
// console.log( a == b );


// let num = 255;
//
// console.log( num.toString(16) );
// console.log( num.toString(2) );


// let num = 1.23456;
//
// console.log( Math.round(num * 100) / 100 );

// let num = 12.34;
// console.log( num.toFixed(1) );

// let num = 12.36;
// console.log( num.toFixed(1) );

// let num = 12.34;
// console.log( num.toFixed(5) );

// console.log(0.1.toString(2));
// console.log(0.2.toString(2));
// console.log((0.1 + 0.2).toString(2));

// let sum = 0.1 + 0.2;
// console.log( sum.toFixed(2) );

// let sum = 0.1 + 0.2;
// console.log( +sum.toFixed(2) );

// console.log( (0.1 * 10 + 0.2 * 10) / 10 );
// console.log( (0.28 * 100 + 0.14 * 100) / 100);

//console.log( 9999999999999999 );

// console.log( isNaN(NaN) );
// console.log( isNaN("str") );

//console.log( NaN === NaN );

// console.log( isFinite("15") );
// console.log( isFinite("str") );
// console.log( isFinite(Infinity) );

// let num = +prompt("Enter a number", '');
//
// console.log( isFinite(num) );

// console.log( Number.isNaN(NaN) );
// console.log( Number.isNaN("str" / 2) );
//
// console.log( Number.isNaN("str") );
// console.log( isNaN("str") );

// console.log( Number.isFinite(123) );
// console.log( Number.isFinite(Infinity) );
// console.log( Number.isFinite(2 / 0) );
//
// console.log( Number.isFinite("123") );
// console.log( isFinite("123") );

// console.log( parseInt('100px') );
// console.log( parseFloat('12.5em') );
//
// console.log( parseInt('12.3') );
// console.log( parseFloat('12.3.4') );


// console.log( parseInt('0xff', 16) );
// console.log( parseInt('ff', 16) );
//
// console.log( parseInt('2n9c', 36) );


// console.log( Math.max(3, 5, -10, 0, 1) );
// console.log( Math.min(1, 2) );

//console.log( Math.pow(2, 10) );

// let a = +prompt("The first number?", "");
// let b = +prompt("The second number?", "");
//
// console.log( a + b );

// function readNumber() {
//     let num;
//
//     do {
//         num = prompt("Enter a number please?", 0);
//     } while ( !isFinite(num) );
//
//     if (num === null || num === '') return null;
//
//     return +num;
// }
//
// console.log(`Read: ${readNumber()}`);

// let i = 0;
// while (i < 11) {
//     i += 0.2;
//     if (i > 9.8 && i < 10.2) console.log( i );
// }

// function random(min, max) {
//     return min + Math.random() * (max - min);
// }
//
// console.log( random(1, 5) );
// console.log( random(1, 5) );
// console.log( random(1, 5) );

// function sum(a, b) {
//     return a + b;
// }
//
// console.log(`1 + 2 = ${sum(1, 2)}.`);

// let guestList = `Guests:
//  * John
//  * Pete
//  * Mary
// `;
//
// console.log(guestList);

// let guestList = "Guests:\n * John\n * Pete\n * Mary";
//
// console.log(guestList);

// let str1 = "Hello\nWorld";
//
// let str2 = `Hello
// World`;
//
// console.log(str1 == str2);

// let str = `Hello`;
//
// console.log( str[0] );
// console.log( str.at(0) );
//
// console.log( str[str.length - 1] );
// console.log( str.at(-1) );

// let str = `Hello`;
//
// console.log( str[-2] );
// console.log( str.at(-2) );

// for (let char of "Hello") {
//     console.log(char);
// }

// let str = 'Hi';
//
// str[0] = 'h';
// console.log( str[0] );

// let str = 'Hi';
//
// str = 'h' + str[1];
//
// console.log( str );

// console.log( 'Interface'.toUpperCase() );
// console.log( 'Interface'.toLowerCase() );

//console.log( 'Interface'[0].toLowerCase() );

// let str = 'Widget with id';
//
// console.log( str.indexOf('Widget') );
// console.log( str.indexOf('widget') );
//
// console.log( str.indexOf("id") );

// let str = 'Widget with id';
//
// console.log( str.indexOf('id', 2) );

// let str = 'As sly as a fox, as strong as an ox';
//
// let target = 'as';
//
// let pos = 0;
// while (true) {
//     let foundPos = str.indexOf(target, pos);
//     if (foundPos == -1) break;
//
//     console.log( `Found at ${foundPos}` );
//     pos = foundPos + 1;
// }

// let str = "As sly as a fox, as strong as an ox";
// let target = "as";
//
// let pos = -1;
// while ((pos = str.indexOf(target, pos + 1)) != -1) {
//     console.log( pos );
// }

// let str = "Widget with id";
//
// if (str.indexOf("Widget") != -1) {
//     console.log("We found it");
// }

// console.log( "Widget with id".includes("Widget") );
//
// console.log( "Hello".includes("Bye") );

//console.log( "Widget".includes("id", 3) );

// let str = "stringify";
// console.log( str.slice(0, 5) );
// console.log( str.slice(0, 1) );

// let str = "stringify";
// console.log( str.slice(2) );

// let fruits = ["Apple", "Orange", "Plum"];
//
// console.log( fruits[0] );
// console.log( fruits[1] );
// console.log( fruits[2] );

// let fruits = ["Apple", "Orange", "Plum"];
//
// console.log( fruits.length );

// let fruits = ["Apple", "Orange", "Pear"];
//
// console.log( fruits.pop() );
//
// console.log( fruits );

// let fruits = ["Apple", "Orange"];
//
// fruits.push("Pear");
//
// console.log( fruits );

// let fruits = ["Apple"];
//
// fruits.push("Orange", "Peach");
// fruits.unshift("Pineapple", "Lemon");
//
// console.log( fruits );

// let fruits = ["Apple", "Orange", "Plum"];
//
// for (let fruit of fruits) {
//     console.log( fruit );
// }

// function camelize(str) {
//     return str
//         .split('-')
//         .map(
//             (word, index) => index == 0 ? word : word[0].toUpperCase() + word.slice(1)
//         )
//         .join('');
// }

// function filterRange(arr, a, b) {
//     return arr.filter(item => (a <= item && item <= b));
// }
//
// let arr = [5, 3, 8, 1];
//
// let filtered = filterRange(arr, 1, 4);
//
// console.log( filtered );
//
// console.log( arr );


// function copySorted(arr) {
//     return arr.slice().sort();
// }
//
// let arr = ["HTML", "JavaScript", "CSS"];
//
// let sorted = copySorted(arr);
//
// console.log( sorted );
// console.log( arr );