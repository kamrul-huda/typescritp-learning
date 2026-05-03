type GenericArray<value> = Array<value>;

const friends: GenericArray<string> = ["x", "y", "z"];
const rollNumber: GenericArray<number> = [3, 6, 99];
const isEligibleList: GenericArray<boolean> = [true, false, true];

type Coordinates<x, y> = [X, Y];

const coordinates1: Coordinates<number, number> = [20, 30];
const coordinates2: Coordinates<string, string> = ["x", "y"];

//console.log(coordinates1);

type User = { name: string; age: number };

const userList: GenericArray<User> = [
  {
    name: "Mr. x",
    age: 20,
  },
  {
    name: "Mr. y",
    age: 29,
  },
];
