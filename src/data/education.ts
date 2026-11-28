export interface Education {
  key:
    | "mastersPhysicsTechnology"
    | "bachelorPhysics"
    | "aecTransactionalWebDevelopment"
    | "certificateAppliedComputerScience"
    | "dessEcommerce";
  institution: string;
}

export const education: Education[] = [
  {
    key: "bachelorPhysics",
    institution: "Moldova",
  },
  {
    key: "mastersPhysicsTechnology",
    institution: "Moldova",
  },
  {
    key: "aecTransactionalWebDevelopment",
    institution: "Collège Ahuntsic",
  },
  {
    key: "certificateAppliedComputerScience",
    institution: "Université de Montréal",
  },
  {
    key: "dessEcommerce",
    institution: "HEC Montréal",
  },
];
