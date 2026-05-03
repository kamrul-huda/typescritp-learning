const createArrayWithGeneric = <T>(value: T) => {
  return [value];
};

const arrString = createArrayWithGeneric("Apple");
const arrNumber = createArrayWithGeneric(2);
const arrObj = createArrayWithGeneric({ id: 2, name: "x" });

const createArrayWithTuple = (param1: string, param2: string) => [
  param1,
  param2,
];
const createArrayTupleWithGeneric = <X, Y>(param1: X, param2: Y) => [
  param1,
  param2,
];

const rest1 = createArrayTupleWithGeneric("xx", 2);

const addStudentToCourse = <T>(studentInfo: T) => {
  return {
    course: "Next Level",
    ...studentInfo,
  };
};

const student1 = {
  id: 11,
  name: "Mizan",
  hasPen: true,
};

const student2 = {
  id: 21,
  name: "Rana",
  hasCar: true,
  isMarried: true,
};

console.log(addStudentToCourse(student2));
