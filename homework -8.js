const user = {
  name: "Fatima",
  age: 19,
  email: "fatima@example.com",
  gender: "девушка",
  height: 163,
  country: "Россия",
  city: "Санкт-Петербург",
  maritalStatus: "незамужем",
  nationality: "аварка",
};

console.log(user);

//4 задание

const auto = {
  brand: "Mercedes",
  model: "E-Class",
  year: 2023,
  color: "black",
  transmission: "automatic",
  owner: mother,
};

auto.owner = user;
console.log(auto);

//5 задание

function addMaxSpedd(car) {
  if (!("maxSpeed" in car)) {
    car.maxSpeed = 200;
  }
}

addMaxSpedd(auto);
console.log(auto);

//6 задание

function findCarCountry(car, property) {
  console.log(car[property]);
}

findCarCountry(auto, "brand");

//7 задание

const products = ["butter", "bread", "meat"];

// 8 задание

const bookone = {
  name: "Jack London",
  author: "Martin Eden",
  year: 2026,
  color: "red",
  genre: "fantasy",
};

const booktwo = {
  name: "1984",
  author: "George Orwell",
  year: 1993,
  color: "black",
  genre: "distopian fiction",
};

const bookthree = {
  name: "The Master and Margarita",
  author: "Mikhail Bulgakov",
  year: 1967,
  color: "green",
  genre: "satire",
};

const bookfour = {
  name: "Wuthering Heights",
  author: "Emily Bronte",
  year: 1847,
  color: "blue",
  genre: "romance",
};

const books = [bookone, booktwo, bookthree];

books.push(bookfour);

console.log(books);

// 9 задание

const onebook = {
  title: "Fourth Wing",
  author: "Rebecca Yarros",
  year: 2021,
  color: "purple",
  genre: "fantasy romance",
};

const twobook = {
  title: "The Hunger Games",
  author: "Suzanne Collins",
  year: 2008,
  color: "red",
  genre: "dystopian fiction",
};

const threebook = {
  title: "The Kite Runner",
  author: "Khaled Hosseini",
  year: 2003,
  color: "blue",
  genre: "drama",
};

const bookss = [onebook, twobook, threebook];

const allBooks = [...books, ...bookss];

console.log(allBooks);

// 10 задание

function checkRare(books) {
  books.map(function (book) {
    book.isRare = book.year > 2000;
  });
}

checkRare(allBooks);
console.log(allBooks);