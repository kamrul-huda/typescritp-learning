interface Developer<T, X = null> {
  name: string;
  salary: number;
  device: {
    brand: string;
    model: string;
    releaseYear: string;
  };
  smartwatch: T;
  bike?: X;
}

interface IBrandWithoutWatch {
  heartRate: string;
  stopWatch: boolean;
}

interface IBike {
  brand: string;
  engineCapacity: string;
}

interface IAppleWatch {
  heartRate: string;
  callSupport: boolean;
  AIFeature: boolean;
}

const poorDeveloper: Developer<IBrandWithoutWatch> = {
  name: "Mr. poor",
  salary: 200,
  device: {
    brand: "Lenevo",
    model: "A20",
    releaseYear: "2019",
  },
  smartwatch: {
    heartRate: "120",
    stopWatch: true,
  },
  bike: null,
};

const richDeveloper: Developer<IAppleWatch, IBike> = {
  name: "Mr. rich",
  salary: 200,
  device: {
    brand: "HP",
    model: "x34",
    releaseYear: "2026",
  },
  smartwatch: {
    heartRate: "120",
    callSupport: true,
    AIFeature: true,
  },
  bike: {
    brand: "Yamaha",
    engineCapacity: "300cc",
  },
};
