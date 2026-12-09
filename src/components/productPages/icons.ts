const clinical = (name: string) => `/assets/clinical/${name}.svg`;
const minor = (name: string) => `/assets/minor-ailments/${name}.svg`;

export const serviceIcons = {
  minorAilments: clinical("service-minor"),
  vaccination: clinical("service-vaccination"),
  injection: clinical("service-injection"),
  prescription: clinical("service-prescription"),
  review: clinical("service-review"),
  testing: clinical("service-testing"),
};

export const clinicalConditionIcons = {
  acne: clinical("condition-acne"),
  contact: clinical("condition-contact"),
  dandruff: clinical("condition-dandruff"),
  diaper: clinical("condition-diaper"),
  eczema: clinical("condition-eczema"),
  infection: clinical("condition-infection"),
  ringworm: clinical("condition-ringworm"),
  skin: clinical("condition-skin"),
};

export const vaccineIcons = {
  covid: clinical("vaccine-covid"),
  syringe: clinical("vaccine-syringe"),
};

export const connectedIcons = {
  booking: clinical("connected-booking"),
  intake: clinical("connected-intake"),
  assessment: clinical("connected-assessment"),
  documentation: clinical("connected-documentation"),
  communication: clinical("connected-communication"),
  followup: clinical("connected-followup"),
};

export const capabilityIcons = {
  intake: minor("icon-intake"),
  safety: minor("icon-safety"),
  treatment: minor("icon-treatment"),
  record: minor("icon-record"),
};

export const conditionIcons = {
  acne: minor("condition-acne"),
  contact: minor("condition-contact"),
  diaper: minor("condition-diaper"),
  dandruff: minor("condition-dandruff"),
  infection: minor("condition-infection"),
  eczema: minor("condition-eczema"),
  ringworm: minor("condition-ringworm"),
  skin: minor("condition-skin"),
  coldSores: minor("condition-cold-sores"),
  shingles: minor("condition-shingles"),
  insectBites: minor("condition-insect-bites"),
  impetigo: minor("condition-impetigo"),
  scabies: minor("condition-scabies"),
  pinworms: minor("condition-pinworms"),
  reflux: minor("condition-reflux"),
  heartburn: minor("condition-heartburn"),
  hemorrhoids: minor("condition-hemorrhoids"),
  oralUlcers: minor("condition-oral-ulcers"),
  nausea: minor("condition-nausea"),
  musculoskeletal: minor("condition-musculoskeletal"),
  cramps: minor("condition-cramps"),
  headache: minor("condition-headache"),
  rhinitis: minor("condition-rhinitis"),
  sinusitis: minor("condition-sinusitis"),
  conjunctivitis: minor("condition-conjunctivitis"),
  uti: minor("condition-uti"),
  candidiasis: minor("condition-candidiasis"),
  oralCandidiasis: minor("condition-oral-candidiasis"),
};
