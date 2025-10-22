// Task 1: Grocery List Manager
let groceryList = ["bread", "milk", "eggs"];
console.log("Initial grocery list:", groceryList);
alert("Initial grocery list: " + groceryList.join(", "));

groceryList.unshift("butter");
console.log("After adding at beginning:", groceryList);
alert("After adding at beginning: " + groceryList.join(", "));

groceryList.push("cheese");
console.log("After adding at end:", groceryList);
alert("After adding at end: " + groceryList.join(", "));

groceryList.shift();
console.log("After removing from start:", groceryList);
alert("After removing from start: " + groceryList.join(", "));

groceryList.pop();
console.log("After removing from end:", groceryList);
alert("After removing from end: " + groceryList.join(", "));

console.log("Final updated grocery list:", groceryList);
alert("Final updated grocery list: " + groceryList.join(", "));
// Task 2: Student List Update
let students = ["Aroosa", "Areeba", "Fatima", "Zoya", "Amna"];
console.log("Original student list:", students);
alert("Original student list: " + students.join(", "));

students.splice(2, 1, "Ayesha");
console.log("After replacing 3rd student:", students);
alert("After replacing 3rd student: " + students.join(", "));

students.splice(1, 0, "Minsa");
console.log("After adding at 2nd position:", students);
alert("After adding at 2nd position: " + students.join(", "));

let shortList = students.slice(0, 3);
console.log("Short list of first 3 students:", shortList);
alert("Short list of first 3 students: " + shortList.join(", "));

console.log("Final updated student list:", students);
alert("Final updated student list: " + students.join(", "));
// Task 3: Favorite Movies Collection
let movies = ["Inception", "Interstellar", "The Matrix", "The Dark Knight", "Parasite"];
console.log("Initial movie list:", movies);
alert("Initial movie list: " + movies.join(", "));

movies.push("Tenet", "Fight Club");
console.log("After adding 2 more movies:", movies);
alert("After adding 2 more movies: " + movies.join(", "));

movies.splice(3, 1); // Removes "The Dark Knight"
console.log("After removing one from the middle:", movies);
alert("After removing one from the middle: " + movies.join(", "));

let shortMovies = movies.slice(0, 4);
console.log("Short movie list (4 movies):", shortMovies);
alert("Short movie list (4 movies): " + shortMovies.join(", "));

movies.unshift("The Prestige");
console.log("After adding one at the start:", movies);
alert("After adding one at the start: " + movies.join(", "));

console.log("Final full movie list:", movies);
console.log("Final short movie list:", shortMovies);
alert("Final full movie list: " + movies.join(", "));
alert("Final short movie list: " + shortMovies.join(", "));

