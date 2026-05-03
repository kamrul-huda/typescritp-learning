type User = {
  name: string;
  age: number;
};

type Role = {
  role: "admin" | "user";
};

type UserRole = User & Role;

interface IUser {
  name: string;
  age: number;
}

interface IUserRole extends IUser {
  role: "admin" | "user";
}

const User1: IUserRole = {
  name: "Mr. x",
  age: 50,
  role: "admin",
};

const User2: User = {
  name: "Mr. y",
  age: 60,
};

type Friends = string[];

const friends: Friends = ["a", "b", "c"];

interface IFriends {
  [index: number]: string;
}

const newFriends: IFriends = ["a", "b", "c"];

type Add = (num1: number, num2: number) => number;
const add: Add = (num1, num2) => num1 + num2;

interface IAdd {
  (num1: number, num2: number): number;
}
const newAdd: IAdd = (num1, num2) => num1 + num2;
