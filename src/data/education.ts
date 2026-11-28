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
    key: "dessEcommerce",
    institution: "HEC Montréal",
  },
  {
    key: "certificateAppliedComputerScience",
    institution: "Université de Montréal",
  },
  {
    key: "aecTransactionalWebDevelopment",
    institution: "Collège Ahuntsic",
  },
  {
    key: "mastersPhysicsTechnology",
    institution: "Moldova",
  },
  {
    key: "bachelorPhysics",
    institution: "Moldova",
  },
];
