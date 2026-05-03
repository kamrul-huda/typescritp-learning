const kgToGMConverter = (
  input: number | string,
): number | string | undefined => {
  if (typeof input === "number") {
    return input * 1000;
  } else if (typeof input === "string") {
    const [value] = input.split(" ");
    return `Converted output is: ${Number(value) * 1000}`;
  }
};

const result1 = kgToGMConverter(3) as number;
console.log(result1);

const result2 = kgToGMConverter("3 KG") as string;
console.log(result2);
