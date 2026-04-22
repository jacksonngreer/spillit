// ============================================================
// Four Lucky Kids — Sick Visit Intake Form
// Drop this file into your Next.js project as:
//   pages/intake.jsx  (Pages Router)
//   app/intake/page.jsx  (App Router — add "use client" at top)
//
// Replace WEBHOOK_URL with your Power Automate HTTP trigger URL.
// ============================================================

import { useState } from 'react';

const WEBHOOK_URL = 'YOUR_POWER_AUTOMATE_WEBHOOK_URL_HERE';

const SYSTEMS = [
  'Infectious Disease / Fever',
  'Rash',
  'Respiratory / Lungs',
  'Cardiovascular / Heart',
  'Gastroenterology / GI',
  'Neurological / Headache / Seizure',
  'Musculoskeletal',
];

const INITIAL_FORM = {
  // Section 1 — Patient Info
  patientFirstName: '',
  patientLastName: '',
  patientDateOfBirth: '',
  guardianFirstName: '',
  guardianLastName: '',
  guardianPhone: '',
  guardianEmail: '',
  consentToContact: '',

  // Section 3 — General Symptoms
  symptomsDescription: '',
  symptomsDuration: '',
  hasFever: '',
  feverHeight: '',
  feverMeasurementMethod: '',
  lastUrination: '',
  hasTakenMedications: '',
  medicationsList: '',
  anyoneSickAround: '',
  describeIllnessAround: '',
  otherSymptoms: '',

  // Infectious Disease Detail
  infectiousHasRash: '',
  infectiousRashDescription: '',
  infectiousRecentTravel: '',
  infectiousTravelLocation: '',
  infectiousHasPets: '',
  infectiousPetTypes: '',

  // Rash Detail
  rashDuration: '',
  rashDescription: '',
  rashRecentTravel: '',
  rashTravelLocation: '',
  rashHasPets: '',
  rashPetTypes: '',

  // Respiratory Detail
  respCongestion: '',
  respRunnyNose: '',
  respHasCough: '',
  respCoughWorsening: '',
  respCoughProductive: '',
  respCoughLook: '',
  respCoughStarted: '',
  respShortnessOfBreath: '',
  respWhenShortnessOfBreath: '',
  respDifficultyBreathing: '',
  respWhenDifficultyBreathing: '',
  respWheezing: '',
  respWhenWheezing: '',

  // Cardiovascular Detail
  cardChestPain: '',
  cardChestPainReproducible: '',
  cardChestPainType: '',
  cardPalpitations: '',
  cardWhenPalpitations: '',
  cardHasFainted: '',
  cardWhatDoingPriorToFaint: '',
  cardCongestion: '',
  cardRunnyNose: '',
  cardHasCough: '',
  cardCoughWorsening: '',
  cardCoughProductive: '',
  cardCoughLook: '',
  cardCoughStarted: '',
  cardShortnessOfBreath: '',
  cardWhenShortnessOfBreath: '',
  cardDifficultyBreathing: '',
  cardWhenDifficultyBreathing: '',
  cardWheezing: '',
  cardWhenWheezing: '',
  cardFamilyHistoryDeathBefore50: '',
  cardFamilyHistoryUnexplainedDrowning: '',
  cardFamilyHistoryUnexplainedCarAccident: '',
  cardFamilyHistoryCongenitalCardio: '',
  cardFamilyHistoryCardioExplanation: '',

  // GI Detail
  giNausea: '',
  giVomiting: '',
  giWhenVomiting: '',
  giVomitLook: '',
  giVomitColor: '',
  giDiarrhea: '',
  giBowelMovementsPerDay: '',
  giLastBowelMovement: '',
  giStoolDescription: '',
  giPain: '',
  giPainStarted: '',
  giPainType: '',
  giPainConstancy: '',
  giPainBetter: '',
  giPainQuadrant: '',
  giPainRadiates: '',
  giPainMoved: '',
  giPainUrinate: '',

  // Neurological Detail
  neuroHasHeadache: '',
  neuroHeadacheDescription: '',
  neuroHeadacheProgression: '',
  neuroHeadacheConstancy: '',
  neuroHeadacheBetter: '',
  neuroHeadacheWorse: '',
  neuroHistoryOfTrauma: '',
  neuroTraumaHowLongAgo: '',
  neuroLightBothersEyes: '',
  neuroHasSeizures: '',
  neuroSeizureOccurred: '',
  neuroSeizureDescription: '',
  neuroHistoryOfSeizures: '',
  neuroSeizuresGettingWorse: '',
  neuroSeizuresWorseDescription: '',
  neuroSeizuresPerDay: '',
  neuroNormalSeizureCount: '',
  neuroHasNeurologist: '',
  neuroNeurologistName: '',
  neuroOnAntiepileptics: '',
  neuroAntiepilepticsList: '',
  neuroHistoryOfTrauma2: '',
  neuroTrauma2HowLongAgo: '',
  neuroFeelsNauseous: '',
  neuroNauseaDescription: '',
  neuroHasVomiting: '',
  neuroWhenVomiting: '',
  neuroVisualChanges: '',
  neuroVisualChangesDescription: '',

  // Musculoskeletal Detail
  musculoPainLocation: '',
  musculoPainDescription: '',
  musculoHistoryOfTrauma: '',
  musculoTraumaHowLongAgo: '',
  musculoHasSeenForPain: '',
  musculoWhoSeenForPain: '',
  musculoPainBetter: '',
  musculoPainWorse: '',
  musculoWeakness: '',
  musculoNumbness: '',
  musculoCramping: '',
  musculoTingling: '',
  musculoSwelling: '',
  musculoDeformity: '',
};

// ─── Sub-field visibility (within a visible system section) ──
const sub = {
  feverDetails: (f) => f.hasFever === 'Yes',
  medicationsList: (f) => f.hasTakenMedications === 'Yes',
  describeIllnessAround: (f) => f.anyoneSickAround === 'Yes',

  infectiousRashDescription: (f) => f.infectiousHasRash === 'Yes',
  infectiousTravelLocation: (f) => f.infectiousRecentTravel === 'Yes',
  infectiousPetTypes: (f) => f.infectiousHasPets === 'Yes',

  rashTravelLocation: (f) => f.rashRecentTravel === 'Yes',
  rashPetTypes: (f) => f.rashHasPets === 'Yes',

  respWhenShortnessOfBreath: (f) => f.respShortnessOfBreath === 'Yes',
  respWhenDifficultyBreathing: (f) => f.respDifficultyBreathing === 'Yes',
  respWhenWheezing: (f) => f.respWheezing === 'Yes',

  cardChestPainDetails: (f) => f.cardChestPain === 'Yes',
  cardWhenPalpitations: (f) => f.cardPalpitations === 'Yes',
  cardWhatDoingPriorToFaint: (f) => f.cardHasFainted === 'Yes',
  cardWhenShortnessOfBreath: (f) => f.cardShortnessOfBreath === 'Yes',
  cardWhenDifficultyBreathing: (f) => f.cardDifficultyBreathing === 'Yes',
  cardWhenWheezing: (f) => f.cardWheezing === 'Yes',
  cardFamilyHistoryCardioExplanation: (f) => f.cardFamilyHistoryCongenitalCardio === 'Yes',

  giWhenVomiting: (f) => f.giVomiting === 'Yes',
  giVomitDetails: (f) => f.giVomiting === 'Yes',
  giPainDetails: (f) => f.giPain === 'Yes',

  neuroTraumaHowLongAgo: (f) => f.neuroHistoryOfTrauma === 'Yes',
  neuroSeizureDetails: (f) => f.neuroHasSeizures === 'Yes',
  neuroSeizureHistoryDetails: (f) => f.neuroHistoryOfSeizures === 'Yes',
  neuroNeurologistName: (f) => f.neuroHasNeurologist === 'Yes',
  neuroAntiepilepticsList: (f) => f.neuroOnAntiepileptics === 'Yes',
  neuroTrauma2HowLongAgo: (f) => f.neuroHistoryOfTrauma2 === 'Yes',
  neuroNauseaDescription: (f) => f.neuroFeelsNauseous === 'Yes',
  neuroWhenVomiting: (f) => f.neuroHasVomiting === 'Yes',
  neuroVisualChangesDescription: (f) => f.neuroVisualChanges === 'Yes',

  musculoTraumaHowLongAgo: (f) => f.musculoHistoryOfTrauma === 'Yes',
  musculoWhoSeenForPain: (f) => f.musculoHasSeenForPain === 'Yes',
};

// ─── Validation ───────────────────────────────────────────────
function validate(f, selectedSystems) {
  const errors = {};
  const req = (key, label) => { if (!f[key]?.trim()) errors[key] = `${label} is required.`; };
  const reqIf = (condition, key, label) => { if (condition && !f[key]?.trim()) errors[key] = `${label} is required.`; };
  const has = (s) => selectedSystems.includes(s);

  // Section 1
  req('patientFirstName', "Patient's first name");
  req('patientLastName', "Patient's last name");
  req('patientDateOfBirth', "Patient's date of birth");
  req('guardianFirstName', 'Parent/guardian first name');
  req('guardianLastName', 'Parent/guardian last name');
  req('guardianPhone', 'Contact phone number');
  req('guardianEmail', 'Email address');
  req('consentToContact', 'Consent to contact');

  // General Symptoms
  req('symptomsDescription', 'Symptoms description');
  req('symptomsDuration', 'Symptoms duration');
  req('hasFever', 'Fever question');
  reqIf(sub.feverDetails(f), 'feverHeight', 'Fever height');
  reqIf(sub.feverDetails(f), 'feverMeasurementMethod', 'Temperature measurement method');
  req('lastUrination', 'Last urination');
  req('hasTakenMedications', 'Medications question');
  reqIf(sub.medicationsList(f), 'medicationsList', 'Medications list');
  req('anyoneSickAround', 'Anyone sick around patient');
  reqIf(sub.describeIllnessAround(f), 'describeIllnessAround', 'Description of illness around patient');

  // Infectious Disease
  if (has('Infectious Disease / Fever')) {
    req('infectiousHasRash', 'Rash (infectious disease)');
    reqIf(sub.infectiousRashDescription(f), 'infectiousRashDescription', 'Rash description');
    req('infectiousRecentTravel', 'Recent travel (infectious)');
    req('infectiousHasPets', 'Pets at home (infectious)');
  }

  // Rash
  if (has('Rash')) {
    req('rashDuration', 'Rash duration');
    req('rashDescription', 'Rash description');
    req('rashRecentTravel', 'Recent travel (rash)');
    reqIf(sub.rashTravelLocation(f), 'rashTravelLocation', 'Travel location (rash)');
    req('rashHasPets', 'Pets at home (rash)');
  }

  // Respiratory
  if (has('Respiratory / Lungs')) {
    req('respCongestion', 'Congestion');
    req('respRunnyNose', 'Runny nose');
    req('respHasCough', 'Cough');
    req('respCoughWorsening', 'Cough worsening');
    req('respCoughProductive', 'Cough productive');
    req('respCoughLook', 'Cough appearance');
    req('respCoughStarted', 'Cough start date');
    req('respShortnessOfBreath', 'Shortness of breath');
    reqIf(sub.respWhenShortnessOfBreath(f), 'respWhenShortnessOfBreath', 'When shortness of breath');
    req('respDifficultyBreathing', 'Difficulty breathing');
    req('respWheezing', 'Wheezing');
    reqIf(sub.respWhenWheezing(f), 'respWhenWheezing', 'When wheezing');
  }

  // Cardiovascular
  if (has('Cardiovascular / Heart')) {
    req('cardChestPain', 'Chest pain');
    reqIf(sub.cardChestPainDetails(f), 'cardChestPainReproducible', 'Chest pain reproducible');
    reqIf(sub.cardChestPainDetails(f), 'cardChestPainType', 'Chest pain type');
    req('cardPalpitations', 'Palpitations');
    reqIf(sub.cardWhenPalpitations(f), 'cardWhenPalpitations', 'When palpitations');
    req('cardHasFainted', 'Fainting');
    reqIf(sub.cardWhatDoingPriorToFaint(f), 'cardWhatDoingPriorToFaint', 'Activity prior to fainting');
    req('cardCongestion', 'Congestion (cardiovascular)');
    req('cardRunnyNose', 'Runny nose (cardiovascular)');
    req('cardHasCough', 'Cough (cardiovascular)');
    req('cardCoughWorsening', 'Cough worsening (cardiovascular)');
    req('cardCoughProductive', 'Cough productive (cardiovascular)');
    req('cardCoughLook', 'Cough appearance (cardiovascular)');
    req('cardCoughStarted', 'Cough start date (cardiovascular)');
    req('cardShortnessOfBreath', 'Shortness of breath (cardiovascular)');
    reqIf(sub.cardWhenShortnessOfBreath(f), 'cardWhenShortnessOfBreath', 'When shortness of breath (cardiovascular)');
    req('cardDifficultyBreathing', 'Difficulty breathing (cardiovascular)');
    req('cardWhenDifficultyBreathing', 'When difficulty breathing (cardiovascular)');
    req('cardWheezing', 'Wheezing (cardiovascular)');
    reqIf(sub.cardWhenWheezing(f), 'cardWhenWheezing', 'When wheezing (cardiovascular)');
    req('cardFamilyHistoryDeathBefore50', 'Family history death before 50');
    req('cardFamilyHistoryUnexplainedDrowning', 'Family history unexplained drowning');
    req('cardFamilyHistoryUnexplainedCarAccident', 'Family history unexplained car accident');
    req('cardFamilyHistoryCongenitalCardio', 'Family history congenital cardiovascular disease');
  }

  // GI
  if (has('Gastroenterology / GI')) {
    req('giNausea', 'Nausea');
    req('giVomiting', 'Vomiting');
    reqIf(sub.giWhenVomiting(f), 'giVomitLook', 'Vomit appearance');
    reqIf(sub.giVomitDetails(f), 'giVomitColor', 'Vomit color');
    req('giDiarrhea', 'Diarrhea');
    req('giBowelMovementsPerDay', 'Bowel movements per day');
    req('giLastBowelMovement', 'Last bowel movement');
    req('giStoolDescription', 'Stool description');
    req('giPain', 'GI pain');
    reqIf(sub.giPainDetails(f), 'giPainType', 'Pain type');
    reqIf(sub.giPainDetails(f), 'giPainQuadrant', 'Pain quadrant');
    reqIf(sub.giPainDetails(f), 'giPainRadiates', 'Pain radiates');
    reqIf(sub.giPainDetails(f), 'giPainMoved', 'Pain moved');
    req('giPainUrinate', 'Pain urinating');
  }

  // Neurological
  if (has('Neurological / Headache / Seizure')) {
    req('neuroHasHeadache', 'Headaches');
    reqIf(f.neuroHasHeadache === 'Yes', 'neuroHeadacheDescription', 'Headache description');
    reqIf(f.neuroHasHeadache === 'Yes', 'neuroHeadacheProgression', 'Headache progression');
    reqIf(f.neuroHasHeadache === 'Yes', 'neuroHeadacheConstancy', 'Headache constancy');
    reqIf(f.neuroHasHeadache === 'Yes', 'neuroHeadacheBetter', 'What makes headache better');
    reqIf(f.neuroHasHeadache === 'Yes', 'neuroHeadacheWorse', 'When headache worse');
    req('neuroHistoryOfTrauma', 'History of trauma');
    req('neuroLightBothersEyes', 'Light bothers eyes');
    req('neuroHasSeizures', 'Seizures');
    reqIf(sub.neuroSeizureDetails(f), 'neuroSeizureOccurred', 'Seizure occurred');
    reqIf(sub.neuroSeizureDetails(f), 'neuroSeizureDescription', 'Seizure description');
    req('neuroHistoryOfSeizures', 'History of seizures');
    req('neuroHasNeurologist', 'Has neurologist');
    req('neuroOnAntiepileptics', 'On antiepileptics');
    req('neuroHistoryOfTrauma2', 'History of trauma/hitting head');
    req('neuroFeelsNauseous', 'Feels nauseous (neurological)');
    req('neuroHasVomiting', 'Vomiting (neurological)');
    reqIf(sub.neuroWhenVomiting(f), 'neuroWhenVomiting', 'When vomiting (neurological)');
    req('neuroVisualChanges', 'Visual changes');
  }

  // Musculoskeletal
  if (has('Musculoskeletal')) {
    req('musculoPainLocation', 'Pain location');
    req('musculoPainDescription', 'Pain description');
    req('musculoHistoryOfTrauma', 'History of trauma (musculoskeletal)');
    req('musculoHasSeenForPain', 'Seen for pain');
    reqIf(sub.musculoWhoSeenForPain(f), 'musculoWhoSeenForPain', 'Who seen for pain');
    req('musculoWeakness', 'Weakness');
    req('musculoNumbness', 'Numbness');
    req('musculoCramping', 'Cramping');
    req('musculoTingling', 'Tingling');
    req('musculoSwelling', 'Swelling');
    req('musculoDeformity', 'Deformity');
  }

  return errors;
}

// ─── JSON payload builder ─────────────────────────────────────
function buildPayload(f, selectedSystems) {
  const has = (s) => selectedSystems.includes(s);
  const s = sub;

  return {
    patient: {
      firstName: f.patientFirstName,
      lastName: f.patientLastName,
      dateOfBirth: f.patientDateOfBirth,
    },
    guardian: {
      firstName: f.guardianFirstName,
      lastName: f.guardianLastName,
      phone: f.guardianPhone,
      email: f.guardianEmail,
      consentToContact: f.consentToContact,
    },
    generalSymptoms: {
      symptomsDescription: f.symptomsDescription,
      symptomsDuration: f.symptomsDuration,
      hasFever: f.hasFever,
      ...(s.feverDetails(f) && {
        feverHeight: f.feverHeight,
        feverMeasurementMethod: f.feverMeasurementMethod,
      }),
      lastUrination: f.lastUrination,
      hasTakenMedications: f.hasTakenMedications,
      ...(s.medicationsList(f) && { medicationsList: f.medicationsList }),
      anyoneSickAround: f.anyoneSickAround,
      ...(s.describeIllnessAround(f) && { describeIllnessAround: f.describeIllnessAround }),
      otherSymptoms: f.otherSymptoms || null,
    },
    selectedSystems,
    infectiousDisease: !has('Infectious Disease / Fever') ? null : {
      hasRash: f.infectiousHasRash,
      ...(s.infectiousRashDescription(f) && { rashDescription: f.infectiousRashDescription }),
      recentTravel: f.infectiousRecentTravel,
      ...(s.infectiousTravelLocation(f) && { travelLocation: f.infectiousTravelLocation }),
      hasPets: f.infectiousHasPets,
      ...(s.infectiousPetTypes(f) && { petTypes: f.infectiousPetTypes }),
    },
    rash: !has('Rash') ? null : {
      duration: f.rashDuration,
      description: f.rashDescription,
      recentTravel: f.rashRecentTravel,
      ...(s.rashTravelLocation(f) && { travelLocation: f.rashTravelLocation }),
      hasPets: f.rashHasPets,
      ...(s.rashPetTypes(f) && { petTypes: f.rashPetTypes }),
    },
    respiratory: !has('Respiratory / Lungs') ? null : {
      congestion: f.respCongestion,
      runnyNose: f.respRunnyNose,
      hasCough: f.respHasCough,
      coughWorsening: f.respCoughWorsening,
      coughProductive: f.respCoughProductive,
      coughAppearance: f.respCoughLook,
      coughStarted: f.respCoughStarted,
      shortnessOfBreath: f.respShortnessOfBreath,
      ...(s.respWhenShortnessOfBreath(f) && { whenShortnessOfBreath: f.respWhenShortnessOfBreath }),
      difficultyBreathing: f.respDifficultyBreathing,
      ...(s.respWhenDifficultyBreathing(f) && { whenDifficultyBreathing: f.respWhenDifficultyBreathing }),
      wheezing: f.respWheezing,
      ...(s.respWhenWheezing(f) && { whenWheezing: f.respWhenWheezing }),
    },
    cardiovascular: !has('Cardiovascular / Heart') ? null : {
      chestPain: f.cardChestPain,
      ...(s.cardChestPainDetails(f) && {
        chestPainReproducible: f.cardChestPainReproducible,
        chestPainType: f.cardChestPainType,
      }),
      palpitations: f.cardPalpitations,
      ...(s.cardWhenPalpitations(f) && { whenPalpitations: f.cardWhenPalpitations }),
      hasFainted: f.cardHasFainted,
      ...(s.cardWhatDoingPriorToFaint(f) && { activityPriorToFaint: f.cardWhatDoingPriorToFaint }),
      congestion: f.cardCongestion,
      runnyNose: f.cardRunnyNose,
      hasCough: f.cardHasCough,
      coughWorsening: f.cardCoughWorsening,
      coughProductive: f.cardCoughProductive,
      coughAppearance: f.cardCoughLook,
      coughStarted: f.cardCoughStarted,
      shortnessOfBreath: f.cardShortnessOfBreath,
      ...(s.cardWhenShortnessOfBreath(f) && { whenShortnessOfBreath: f.cardWhenShortnessOfBreath }),
      difficultyBreathing: f.cardDifficultyBreathing,
      whenDifficultyBreathing: f.cardWhenDifficultyBreathing,
      wheezing: f.cardWheezing,
      ...(s.cardWhenWheezing(f) && { whenWheezing: f.cardWhenWheezing }),
      familyHistory: {
        deathBefore50: f.cardFamilyHistoryDeathBefore50,
        unexplainedDrowning: f.cardFamilyHistoryUnexplainedDrowning,
        unexplainedCarAccident: f.cardFamilyHistoryUnexplainedCarAccident,
        congenitalCardioDisease: f.cardFamilyHistoryCongenitalCardio,
        ...(s.cardFamilyHistoryCardioExplanation(f) && { explanation: f.cardFamilyHistoryCardioExplanation }),
      },
    },
    gastroenterology: !has('Gastroenterology / GI') ? null : {
      nausea: f.giNausea,
      vomiting: f.giVomiting,
      ...(s.giWhenVomiting(f) && {
        whenVomiting: f.giWhenVomiting,
        vomitAppearance: f.giVomitLook,
        vomitColor: f.giVomitColor,
      }),
      diarrhea: f.giDiarrhea,
      bowelMovementsPerDay: f.giBowelMovementsPerDay,
      lastBowelMovement: f.giLastBowelMovement,
      stoolDescription: f.giStoolDescription,
      pain: f.giPain,
      ...(s.giPainDetails(f) && {
        painStarted: f.giPainStarted || null,
        painType: f.giPainType,
        painConstancy: f.giPainConstancy || null,
        painBetter: f.giPainBetter || null,
        painQuadrant: f.giPainQuadrant,
        painRadiates: f.giPainRadiates,
        painMoved: f.giPainMoved,
      }),
      painUrinate: f.giPainUrinate,
    },
    neurological: !has('Neurological / Headache / Seizure') ? null : {
      hasHeadache: f.neuroHasHeadache,
      ...(f.neuroHasHeadache === 'Yes' && {
        headacheDescription: f.neuroHeadacheDescription,
        headacheProgression: f.neuroHeadacheProgression,
        headacheConstancy: f.neuroHeadacheConstancy,
        headacheBetter: f.neuroHeadacheBetter,
        headacheWorse: f.neuroHeadacheWorse,
      }),
      historyOfTrauma: f.neuroHistoryOfTrauma,
      ...(s.neuroTraumaHowLongAgo(f) && { traumaHowLongAgo: f.neuroTraumaHowLongAgo }),
      lightBothersEyes: f.neuroLightBothersEyes,
      hasSeizures: f.neuroHasSeizures,
      ...(s.neuroSeizureDetails(f) && {
        seizureOccurred: f.neuroSeizureOccurred,
        seizureDescription: f.neuroSeizureDescription,
      }),
      historyOfSeizures: f.neuroHistoryOfSeizures,
      ...(s.neuroSeizureHistoryDetails(f) && {
        seizuresGettingWorse: f.neuroSeizuresGettingWorse || null,
        ...(f.neuroSeizuresGettingWorse === 'Yes' && { seizuresWorseDescription: f.neuroSeizuresWorseDescription }),
        seizuresPerDay: f.neuroSeizuresPerDay || null,
        normalSeizureCount: f.neuroNormalSeizureCount || null,
      }),
      hasNeurologist: f.neuroHasNeurologist,
      ...(s.neuroNeurologistName(f) && { neurologistName: f.neuroNeurologistName }),
      onAntiepileptics: f.neuroOnAntiepileptics,
      ...(s.neuroAntiepilepticsList(f) && { antiepilepticsList: f.neuroAntiepilepticsList }),
      historyOfTrauma2: f.neuroHistoryOfTrauma2,
      ...(s.neuroTrauma2HowLongAgo(f) && { trauma2HowLongAgo: f.neuroTrauma2HowLongAgo }),
      feelsNauseous: f.neuroFeelsNauseous,
      ...(s.neuroNauseaDescription(f) && { nauseaDescription: f.neuroNauseaDescription }),
      hasVomiting: f.neuroHasVomiting,
      ...(s.neuroWhenVomiting(f) && { whenVomiting: f.neuroWhenVomiting }),
      visualChanges: f.neuroVisualChanges,
      ...(s.neuroVisualChangesDescription(f) && { visualChangesDescription: f.neuroVisualChangesDescription }),
    },
    musculoskeletal: !has('Musculoskeletal') ? null : {
      painLocation: f.musculoPainLocation,
      painDescription: f.musculoPainDescription,
      historyOfTrauma: f.musculoHistoryOfTrauma,
      ...(s.musculoTraumaHowLongAgo(f) && { traumaHowLongAgo: f.musculoTraumaHowLongAgo }),
      hasSeenForPain: f.musculoHasSeenForPain,
      ...(s.musculoWhoSeenForPain(f) && { whoSeenForPain: f.musculoWhoSeenForPain }),
      painBetter: f.musculoPainBetter || null,
      painWorse: f.musculoPainWorse || null,
      weakness: f.musculoWeakness,
      numbness: f.musculoNumbness,
      cramping: f.musculoCramping,
      tingling: f.musculoTingling,
      swelling: f.musculoSwelling,
      deformity: f.musculoDeformity,
    },
    submittedAt: new Date().toISOString(),
  };
}

// ─── Component ────────────────────────────────────────────────
export default function IntakePage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [selectedSystems, setSelectedSystems] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => { const next = { ...prev }; delete next[name]; return next; });
  }

  function handleSystemToggle(system) {
    setSelectedSystems((prev) =>
      prev.includes(system) ? prev.filter((s) => s !== system) : [...prev, system]
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(formData, selectedSystems);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      const el = document.getElementById(firstKey);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload(formData, selectedSystems)),
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setSubmitError('There was a problem submitting your form. Please try again or call our office directly.');
    } finally {
      setSubmitting(false);
    }
  }

  const f = formData;
  const has = (s) => selectedSystems.includes(s);

  // ── Shared render helpers ──────────────────────────────────
  function Field({ id, label, required, error, children }) {
    return (
      <div className={`flk-field${error ? ' flk-field--error' : ''}`}>
        <label htmlFor={id} className="flk-label">
          {label}{required && <span className="flk-required"> *</span>}
        </label>
        {children}
        {error && <span className="flk-error-msg">{error}</span>}
      </div>
    );
  }

  function TextInput({ id, name, required, placeholder = '' }) {
    return (
      <input
        type="text"
        id={id || name}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        required={required}
        placeholder={placeholder}
        className={`flk-input${errors[name] ? ' flk-input--error' : ''}`}
      />
    );
  }

  function TextArea({ id, name, required, placeholder = '', rows = 3 }) {
    return (
      <textarea
        id={id || name}
        name={name}
        value={formData[name]}
        onChange={handleChange}
        required={required}
        placeholder={placeholder}
        rows={rows}
        className={`flk-input${errors[name] ? ' flk-input--error' : ''}`}
      />
    );
  }

  function RadioGroup({ id, name, options, required }) {
    return (
      <div className={`flk-radio-group${errors[name] ? ' flk-radio-group--error' : ''}`} id={id || name}>
        {options.map((opt) => (
          <label key={opt} className="flk-radio-label">
            <input
              type="radio"
              name={name}
              value={opt}
              checked={formData[name] === opt}
              onChange={handleChange}
              required={required}
            />
            {opt}
          </label>
        ))}
      </div>
    );
  }

  function SectionHeader({ number, title, description }) {
    return (
      <div className="flk-section-header">
        {number && <div className="flk-section-badge">{number}</div>}
        <div>
          <h2 className="flk-section-title">{title}</h2>
          {description && <p className="flk-section-desc">{description}</p>}
        </div>
      </div>
    );
  }

  // ── Success Screen ─────────────────────────────────────────
  if (submitted) {
    return (
      <>
        <style>{CSS}</style>
        <div className="flk-wrap">
          <div className="flk-success">
            <div className="flk-success-icon">✓</div>
            <h1 className="flk-success-title">Thank You!</h1>
            <p className="flk-success-body">
              Your intake form has been submitted successfully. Our team will review your responses before your visit.
              If you have any questions, please call our office.
            </p>
          </div>
        </div>
      </>
    );
  }

  // ── Main Form ──────────────────────────────────────────────
  return (
    <>
      <style>{CSS}</style>
      <div className="flk-wrap">

        <header className="flk-header">
          <h1 className="flk-header-title">Four Lucky Kids</h1>
          <p className="flk-header-subtitle">Sick Visit Questionnaire</p>
          <p className="flk-header-note">
            Please complete all sections before your visit. Fields marked <span className="flk-required">*</span> are required.
          </p>
        </header>

        {Object.keys(errors).length > 0 && (
          <div className="flk-alert">
            Please correct the highlighted fields before submitting.
          </div>
        )}
        {submitError && (
          <div className="flk-alert flk-alert--danger">{submitError}</div>
        )}

        <form onSubmit={handleSubmit} noValidate className="flk-form">

          {/* ── Patient Information ───────────────────────── */}
          <section className="flk-section">
            <SectionHeader title="Patient Information" />

            <div className="flk-grid-2">
              <Field id="patientFirstName" label="Patient's First Name" required error={errors.patientFirstName}>
                <TextInput name="patientFirstName" required />
              </Field>
              <Field id="patientLastName" label="Patient's Last Name" required error={errors.patientLastName}>
                <TextInput name="patientLastName" required />
              </Field>
            </div>

            <Field id="patientDateOfBirth" label="Patient's Date of Birth" required error={errors.patientDateOfBirth}>
              <input
                type="date"
                id="patientDateOfBirth"
                name="patientDateOfBirth"
                value={formData.patientDateOfBirth}
                onChange={handleChange}
                required
                className={`flk-input${errors.patientDateOfBirth ? ' flk-input--error' : ''}`}
              />
            </Field>

            <div className="flk-grid-2">
              <Field id="guardianFirstName" label="Parent/Guardian First Name" required error={errors.guardianFirstName}>
                <TextInput name="guardianFirstName" required />
              </Field>
              <Field id="guardianLastName" label="Parent/Guardian Last Name" required error={errors.guardianLastName}>
                <TextInput name="guardianLastName" required />
              </Field>
            </div>

            <div className="flk-grid-2">
              <Field id="guardianPhone" label="Parent/Guardian Contact Phone Number" required error={errors.guardianPhone}>
                <input
                  type="tel"
                  id="guardianPhone"
                  name="guardianPhone"
                  value={formData.guardianPhone}
                  onChange={handleChange}
                  required
                  placeholder="(555) 555-5555"
                  className={`flk-input${errors.guardianPhone ? ' flk-input--error' : ''}`}
                />
              </Field>
              <Field id="guardianEmail" label="Responsible Parent/Guardian Email Address" required error={errors.guardianEmail}>
                <input
                  type="email"
                  id="guardianEmail"
                  name="guardianEmail"
                  value={formData.guardianEmail}
                  onChange={handleChange}
                  required
                  placeholder="email@example.com"
                  className={`flk-input${errors.guardianEmail ? ' flk-input--error' : ''}`}
                />
              </Field>
            </div>

            <Field id="consentToContact" label="Do you consent to be contacted by Four Lucky Kids?" required error={errors.consentToContact}>
              <RadioGroup name="consentToContact" options={['Yes', 'No']} required />
            </Field>
          </section>

          {/* ── Sick Visit Intro ──────────────────────────── */}
          <section className="flk-section flk-section--intro">
            <SectionHeader
              title="Sick Visit"
              description="First you will be asked some general intake questions. Then select which body systems are affected — you will only be shown follow-up questions for the systems that apply to the patient."
            />
          </section>

          {/* ── General Symptoms ──────────────────────────── */}
          <section className="flk-section">
            <SectionHeader number="1" title="General Symptoms" />

            <Field id="symptomsDescription" label="Please describe the patient's symptoms" required error={errors.symptomsDescription}>
              <TextArea name="symptomsDescription" required rows={4} placeholder="Describe all current symptoms…" />
            </Field>

            <Field id="symptomsDuration" label="How long has the patient been having symptoms?" required error={errors.symptomsDuration}>
              <TextArea name="symptomsDuration" required rows={2} placeholder="e.g., 2 days, since Monday…" />
            </Field>

            <Field id="hasFever" label="Has the patient had any fevers?" required error={errors.hasFever}>
              <RadioGroup name="hasFever" options={['Yes', 'No']} required />
            </Field>

            {sub.feverDetails(f) && (
              <>
                <Field id="feverHeight" label="How high was the fever?" required error={errors.feverHeight}>
                  <TextInput name="feverHeight" required placeholder="e.g., 101.5°F" />
                </Field>
                <Field id="feverMeasurementMethod" label="How was this temperature taken?" required error={errors.feverMeasurementMethod}>
                  <RadioGroup name="feverMeasurementMethod" options={['By mouth', 'Under arm', 'Rectal', 'Tactile-Touch', 'Temporal']} required />
                </Field>
              </>
            )}

            <Field id="lastUrination" label="When was the last time the patient urinated? What color was the urine?" required error={errors.lastUrination}>
              <TextArea name="lastUrination" required rows={2} placeholder="Time and color…" />
            </Field>

            <Field id="hasTakenMedications" label="Has the patient taken any medications?" required error={errors.hasTakenMedications}>
              <RadioGroup name="hasTakenMedications" options={['Yes', 'No']} required />
            </Field>

            {sub.medicationsList(f) && (
              <Field id="medicationsList" label="Please list all medications and when was the last dose?" required error={errors.medicationsList}>
                <TextArea name="medicationsList" required rows={3} placeholder="Medication name, dose, last taken…" />
              </Field>
            )}

            <Field id="anyoneSickAround" label="Has anyone around the patient been sick recently?" required error={errors.anyoneSickAround}>
              <RadioGroup name="anyoneSickAround" options={['Yes', 'No']} required />
            </Field>

            {sub.describeIllnessAround(f) && (
              <Field id="describeIllnessAround" label="Please describe the illness of those around the patient" required error={errors.describeIllnessAround}>
                <TextArea name="describeIllnessAround" required rows={3} />
              </Field>
            )}

            <Field id="otherSymptoms" label="Please describe any other symptoms the patient is experiencing" error={errors.otherSymptoms}>
              <TextArea name="otherSymptoms" rows={3} placeholder="Any additional symptoms not yet mentioned…" />
            </Field>
          </section>

          {/* ── System Checklist ──────────────────────────── */}
          <section className="flk-section">
            <SectionHeader number="2" title="Affected Body Systems" />
            <p className="flk-checklist-prompt">
              Are you experiencing any issues with the following systems?{' '}
              <strong>Select all that apply.</strong> If none apply, leave all unchecked and continue to submit.
            </p>
            <div className="flk-checklist">
              {SYSTEMS.map((system) => (
                <label key={system} className={`flk-check-label${has(system) ? ' flk-check-label--selected' : ''}`}>
                  <input
                    type="checkbox"
                    checked={has(system)}
                    onChange={() => handleSystemToggle(system)}
                    className="flk-checkbox"
                  />
                  <span className="flk-check-icon">{has(system) ? '✓' : ''}</span>
                  {system}
                </label>
              ))}
            </div>
            {selectedSystems.length > 0 && (
              <p className="flk-checklist-hint">
                Complete the follow-up questions below for each selected system.
              </p>
            )}
          </section>

          {/* ── System Detail Sections (only selected) ───── */}

          {has('Infectious Disease / Fever') && (
            <section className="flk-section flk-section--system">
              <SectionHeader number="3" title="Infectious Disease / Fever" />
              <Field id="infectiousHasRash" label="Does the patient have a rash?" required error={errors.infectiousHasRash}>
                <RadioGroup name="infectiousHasRash" options={['Yes', 'No']} required />
              </Field>
              {sub.infectiousRashDescription(f) && (
                <Field id="infectiousRashDescription" label="Describe the rash?" required error={errors.infectiousRashDescription}>
                  <TextArea name="infectiousRashDescription" required rows={3} />
                </Field>
              )}
              <Field id="infectiousRecentTravel" label="Any recent travel?" required error={errors.infectiousRecentTravel}>
                <RadioGroup name="infectiousRecentTravel" options={['Yes', 'No']} required />
              </Field>
              {sub.infectiousTravelLocation(f) && (
                <Field id="infectiousTravelLocation" label="If so, where? Please state where in US or country (international)?" error={errors.infectiousTravelLocation}>
                  <TextArea name="infectiousTravelLocation" rows={2} />
                </Field>
              )}
              <Field id="infectiousHasPets" label="Does the patient have any pets at home?" required error={errors.infectiousHasPets}>
                <RadioGroup name="infectiousHasPets" options={['Yes', 'No']} required />
              </Field>
              {sub.infectiousPetTypes(f) && (
                <Field id="infectiousPetTypes" label="What types of pets/animals?" error={errors.infectiousPetTypes}>
                  <TextArea name="infectiousPetTypes" rows={2} />
                </Field>
              )}
            </section>
          )}

          {has('Rash') && (
            <section className="flk-section flk-section--system">
              <SectionHeader number="4" title="Rash" />
              <Field id="rashDuration" label="How long has the patient had the rash?" required error={errors.rashDuration}>
                <TextInput name="rashDuration" required placeholder="e.g., 3 days" />
              </Field>
              <Field id="rashDescription" label="Describe the rash? (location, itchy, blanches, etc.)" required error={errors.rashDescription}>
                <TextArea name="rashDescription" required rows={3} />
              </Field>
              <Field id="rashRecentTravel" label="Any recent travel?" required error={errors.rashRecentTravel}>
                <RadioGroup name="rashRecentTravel" options={['Yes', 'No']} required />
              </Field>
              {sub.rashTravelLocation(f) && (
                <Field id="rashTravelLocation" label="If so, where? Please state where in US or country (international)?" required error={errors.rashTravelLocation}>
                  <TextArea name="rashTravelLocation" required rows={2} />
                </Field>
              )}
              <Field id="rashHasPets" label="Does the patient have any pets at home?" required error={errors.rashHasPets}>
                <RadioGroup name="rashHasPets" options={['Yes', 'No']} required />
              </Field>
              {sub.rashPetTypes(f) && (
                <Field id="rashPetTypes" label="What types of pets/animals?" error={errors.rashPetTypes}>
                  <TextArea name="rashPetTypes" rows={2} />
                </Field>
              )}
            </section>
          )}

          {has('Respiratory / Lungs') && (
            <section className="flk-section flk-section--system">
              <SectionHeader number="5" title="Respiratory / Lungs" />
              <Field id="respCongestion" label="Does the patient have congestion?" required error={errors.respCongestion}>
                <RadioGroup name="respCongestion" options={['Yes', 'No']} required />
              </Field>
              <Field id="respRunnyNose" label="Does the patient have a runny nose?" required error={errors.respRunnyNose}>
                <RadioGroup name="respRunnyNose" options={['Yes', 'No']} required />
              </Field>
              <Field id="respHasCough" label="Does the patient have a cough?" required error={errors.respHasCough}>
                <RadioGroup name="respHasCough" options={['Yes', 'No']} required />
              </Field>
              <Field id="respCoughWorsening" label="Is the cough getting worse?" required error={errors.respCoughWorsening}>
                <RadioGroup name="respCoughWorsening" options={['Yes', 'No', 'Maybe']} required />
              </Field>
              <Field id="respCoughProductive" label="Is the cough productive?" required error={errors.respCoughProductive}>
                <RadioGroup name="respCoughProductive" options={['Yes', 'No']} required />
              </Field>
              <Field id="respCoughLook" label="What does it look like?" required error={errors.respCoughLook}>
                <RadioGroup name="respCoughLook" options={['Clear mucus', 'Yellow mucus', 'Green-brownish', 'Blood']} required />
              </Field>
              <Field id="respCoughStarted" label="When did the cough start?" required error={errors.respCoughStarted}>
                <TextInput name="respCoughStarted" required placeholder="e.g., 3 days ago" />
              </Field>
              <Field id="respShortnessOfBreath" label="Experiencing shortness of breath?" required error={errors.respShortnessOfBreath}>
                <RadioGroup name="respShortnessOfBreath" options={['Yes', 'No']} required />
              </Field>
              {sub.respWhenShortnessOfBreath(f) && (
                <Field id="respWhenShortnessOfBreath" label="When is the patient experiencing shortness of breath?" required error={errors.respWhenShortnessOfBreath}>
                  <RadioGroup name="respWhenShortnessOfBreath" options={['While resting', 'While laying down', 'During Activity', 'All the time']} required />
                </Field>
              )}
              <Field id="respDifficultyBreathing" label="Is the patient having difficulty breathing?" required error={errors.respDifficultyBreathing}>
                <RadioGroup name="respDifficultyBreathing" options={['Yes', 'No']} required />
              </Field>
              {sub.respWhenDifficultyBreathing(f) && (
                <Field id="respWhenDifficultyBreathing" label="When is the patient having difficulty breathing?" error={errors.respWhenDifficultyBreathing}>
                  <RadioGroup name="respWhenDifficultyBreathing" options={['While resting', 'While laying down', 'During activity', 'All the time']} />
                </Field>
              )}
              <Field id="respWheezing" label="Are you currently wheezing?" required error={errors.respWheezing}>
                <RadioGroup name="respWheezing" options={['Yes', 'No']} required />
              </Field>
              {sub.respWhenWheezing(f) && (
                <Field id="respWhenWheezing" label="If so, when do you have wheezing?" required error={errors.respWhenWheezing}>
                  <RadioGroup name="respWhenWheezing" options={['Inspiratory-breathing in', 'Expiratory-breathing out', 'Unsure']} required />
                </Field>
              )}
            </section>
          )}

          {has('Cardiovascular / Heart') && (
            <section className="flk-section flk-section--system">
              <SectionHeader number="6" title="Cardiovascular / Heart" />
              <Field id="cardChestPain" label="Does the patient have chest pain?" required error={errors.cardChestPain}>
                <RadioGroup name="cardChestPain" options={['Yes', 'No']} required />
              </Field>
              {sub.cardChestPainDetails(f) && (
                <>
                  <Field id="cardChestPainReproducible" label="Is the chest pain reproducible by pressing on chest?" required error={errors.cardChestPainReproducible}>
                    <RadioGroup name="cardChestPainReproducible" options={['Yes', 'No']} required />
                  </Field>
                  <Field id="cardChestPainType" label="Describe the chest pain?" required error={errors.cardChestPainType}>
                    <RadioGroup name="cardChestPainType" options={['Intermittent', 'Constant', 'Unsure']} required />
                  </Field>
                </>
              )}
              <Field id="cardPalpitations" label="Does the patient have palpitations?" required error={errors.cardPalpitations}>
                <RadioGroup name="cardPalpitations" options={['Yes', 'No']} required />
              </Field>
              {sub.cardWhenPalpitations(f) && (
                <Field id="cardWhenPalpitations" label="When does the patient feel the palpitations?" required error={errors.cardWhenPalpitations}>
                  <TextInput name="cardWhenPalpitations" required />
                </Field>
              )}
              <Field id="cardHasFainted" label="Has the patient fainted?" required error={errors.cardHasFainted}>
                <RadioGroup name="cardHasFainted" options={['Yes', 'No']} required />
              </Field>
              {sub.cardWhatDoingPriorToFaint(f) && (
                <Field id="cardWhatDoingPriorToFaint" label="What was the patient doing prior?" required error={errors.cardWhatDoingPriorToFaint}>
                  <TextInput name="cardWhatDoingPriorToFaint" required />
                </Field>
              )}
              <div className="flk-subsection-label">Respiratory Symptoms</div>
              <Field id="cardCongestion" label="Do you have congestion?" required error={errors.cardCongestion}>
                <RadioGroup name="cardCongestion" options={['Yes', 'No']} required />
              </Field>
              <Field id="cardRunnyNose" label="Does the patient have runny nose?" required error={errors.cardRunnyNose}>
                <RadioGroup name="cardRunnyNose" options={['Yes', 'No']} required />
              </Field>
              <Field id="cardHasCough" label="Does the patient have a cough?" required error={errors.cardHasCough}>
                <RadioGroup name="cardHasCough" options={['Yes', 'No']} required />
              </Field>
              <Field id="cardCoughWorsening" label="Is the cough worsening?" required error={errors.cardCoughWorsening}>
                <RadioGroup name="cardCoughWorsening" options={['Yes', 'No', 'Maybe']} required />
              </Field>
              <Field id="cardCoughProductive" label="Is your cough productive?" required error={errors.cardCoughProductive}>
                <RadioGroup name="cardCoughProductive" options={['Yes', 'No']} required />
              </Field>
              <Field id="cardCoughLook" label="What does the product of the cough look like?" required error={errors.cardCoughLook}>
                <RadioGroup name="cardCoughLook" options={['Clear mucus', 'Yellow mucus', 'Green-brownish', 'Blood']} required />
              </Field>
              <Field id="cardCoughStarted" label="When did the cough start?" required error={errors.cardCoughStarted}>
                <TextInput name="cardCoughStarted" required placeholder="e.g., 3 days ago" />
              </Field>
              <Field id="cardShortnessOfBreath" label="Is the patient experiencing shortness of breath?" required error={errors.cardShortnessOfBreath}>
                <RadioGroup name="cardShortnessOfBreath" options={['Yes', 'No']} required />
              </Field>
              {sub.cardWhenShortnessOfBreath(f) && (
                <Field id="cardWhenShortnessOfBreath" label="When is the patient experiencing shortness of breath?" error={errors.cardWhenShortnessOfBreath}>
                  <RadioGroup name="cardWhenShortnessOfBreath" options={['While resting', 'While laying down', 'During Activity', 'All the time']} />
                </Field>
              )}
              <Field id="cardDifficultyBreathing" label="Is the patient having difficulty breathing?" required error={errors.cardDifficultyBreathing}>
                <RadioGroup name="cardDifficultyBreathing" options={['Yes', 'No']} required />
              </Field>
              <Field id="cardWhenDifficultyBreathing" label="When is the patient having difficulty breathing?" required error={errors.cardWhenDifficultyBreathing}>
                <RadioGroup name="cardWhenDifficultyBreathing" options={['While resting', 'While laying down', 'During activity', 'All the time']} required />
              </Field>
              <Field id="cardWheezing" label="Is the patient currently wheezing?" required error={errors.cardWheezing}>
                <RadioGroup name="cardWheezing" options={['Yes', 'No']} required />
              </Field>
              {sub.cardWhenWheezing(f) && (
                <Field id="cardWhenWheezing" label="When does the patient have wheezing?" required error={errors.cardWhenWheezing}>
                  <RadioGroup name="cardWhenWheezing" options={['Inspiratory-breathing in', 'Expiratory-breathing out', 'Unsure']} required />
                </Field>
              )}
              <div className="flk-subsection-label">Family History</div>
              <Field id="cardFamilyHistoryDeathBefore50" label="Any family history of death before age 50?" required error={errors.cardFamilyHistoryDeathBefore50}>
                <RadioGroup name="cardFamilyHistoryDeathBefore50" options={['Yes', 'No']} required />
              </Field>
              <Field id="cardFamilyHistoryUnexplainedDrowning" label="Any family history of unexplained drowning?" required error={errors.cardFamilyHistoryUnexplainedDrowning}>
                <RadioGroup name="cardFamilyHistoryUnexplainedDrowning" options={['Yes', 'No']} required />
              </Field>
              <Field id="cardFamilyHistoryUnexplainedCarAccident" label="Any family history of unexplained car accident?" required error={errors.cardFamilyHistoryUnexplainedCarAccident}>
                <RadioGroup name="cardFamilyHistoryUnexplainedCarAccident" options={['Yes', 'No']} required />
              </Field>
              <Field id="cardFamilyHistoryCongenitalCardio" label="Any family history of congenital or childhood cardiovascular disease?" required error={errors.cardFamilyHistoryCongenitalCardio}>
                <RadioGroup name="cardFamilyHistoryCongenitalCardio" options={['Yes', 'No']} required />
              </Field>
              {sub.cardFamilyHistoryCardioExplanation(f) && (
                <Field id="cardFamilyHistoryCardioExplanation" label="Please explain disease and relationship?" error={errors.cardFamilyHistoryCardioExplanation}>
                  <TextInput name="cardFamilyHistoryCardioExplanation" />
                </Field>
              )}
            </section>
          )}

          {has('Gastroenterology / GI') && (
            <section className="flk-section flk-section--system">
              <SectionHeader number="7" title="Gastroenterology / GI" />
              <Field id="giNausea" label="Does the patient feel nauseous?" required error={errors.giNausea}>
                <RadioGroup name="giNausea" options={['Yes', 'No']} required />
              </Field>
              <Field id="giVomiting" label="Has the patient been vomiting?" required error={errors.giVomiting}>
                <RadioGroup name="giVomiting" options={['Yes', 'No']} required />
              </Field>
              {sub.giWhenVomiting(f) && (
                <>
                  <Field id="giWhenVomiting" label="When is the patient vomiting?" error={errors.giWhenVomiting}>
                    <RadioGroup name="giWhenVomiting" options={['Related to meals', 'Unrelated to meal', 'After coughing']} />
                  </Field>
                  <Field id="giVomitLook" label="What does the vomit look like?" required error={errors.giVomitLook}>
                    <RadioGroup name="giVomitLook" options={['Food-formula', 'Mucus', 'Blood']} required />
                  </Field>
                  <Field id="giVomitColor" label="What color is your vomit?" required error={errors.giVomitColor}>
                    <RadioGroup name="giVomitColor" options={['Clear', 'Yellow-greenish', 'Bright Red', 'Dark Red', 'Brown']} required />
                  </Field>
                </>
              )}
              <Field id="giDiarrhea" label="Does the patient have diarrhea?" required error={errors.giDiarrhea}>
                <RadioGroup name="giDiarrhea" options={['Yes', 'No']} required />
              </Field>
              <Field id="giBowelMovementsPerDay" label="How many bowel/poop movements per day?" required error={errors.giBowelMovementsPerDay}>
                <RadioGroup name="giBowelMovementsPerDay" options={['1', '2', '3', '4', '5', '6', '7', '>7']} required />
              </Field>
              <Field id="giLastBowelMovement" label="When was your last bowel movement?" required error={errors.giLastBowelMovement}>
                <RadioGroup name="giLastBowelMovement" options={['1-7 days ago', '> 1 week ago']} required />
              </Field>
              <Field id="giStoolDescription" label="Describe what your stool looks like? Both color and consistency" required error={errors.giStoolDescription}>
                <TextArea name="giStoolDescription" required rows={3} />
              </Field>
              <Field id="giPain" label="Is the patient suffering from pain?" required error={errors.giPain}>
                <RadioGroup name="giPain" options={['Yes', 'No']} required />
              </Field>
              {sub.giPainDetails(f) && (
                <>
                  <Field id="giPainStarted" label="When did the pain start?" error={errors.giPainStarted}>
                    <TextInput name="giPainStarted" />
                  </Field>
                  <Field id="giPainType" label="Describe your pain type?" required error={errors.giPainType}>
                    <RadioGroup name="giPainType" options={['Sharp', 'Dull', 'Achy', 'Not sure']} required />
                  </Field>
                  <Field id="giPainConstancy" label="Is the pain...?" error={errors.giPainConstancy}>
                    <RadioGroup name="giPainConstancy" options={['Intermittent', 'Constant', 'Unsure']} />
                  </Field>
                  <Field id="giPainBetter" label="What makes the pain better?" error={errors.giPainBetter}>
                    <TextInput name="giPainBetter" />
                  </Field>
                  <Field id="giPainQuadrant" label="What quadrant is the pain?" required error={errors.giPainQuadrant}>
                    <RadioGroup name="giPainQuadrant" options={['RUQ', 'Epigastric (top middle)', 'LUQ', 'Right flank', 'Umbilical (belly button)', 'Left flank', 'RLQ', 'Suprapubic', 'LLQ', 'Unsure region']} required />
                  </Field>
                  <Field id="giPainRadiates" label="Does the pain move/radiate?" required error={errors.giPainRadiates}>
                    <RadioGroup name="giPainRadiates" options={['Yes', 'No']} required />
                  </Field>
                  <Field id="giPainMoved" label="Has the pain moved from one quadrant to another?" required error={errors.giPainMoved}>
                    <RadioGroup name="giPainMoved" options={['Yes', 'No']} required />
                  </Field>
                </>
              )}
              <Field id="giPainUrinate" label="Does it hurt to urinate?" required error={errors.giPainUrinate}>
                <TextInput name="giPainUrinate" required placeholder="Yes/No — describe if yes" />
              </Field>
            </section>
          )}

          {has('Neurological / Headache / Seizure') && (
            <section className="flk-section flk-section--system">
              <SectionHeader number="8" title="Neurological / Headache / Seizure" />
              <div className="flk-subsection-label">Headache</div>
              <Field id="neuroHasHeadache" label="Is the patient experiencing headaches?" error={errors.neuroHasHeadache}>
                <RadioGroup name="neuroHasHeadache" options={['Yes', 'No']} />
              </Field>
              {f.neuroHasHeadache === 'Yes' && (
                <>
                  <Field id="neuroHeadacheDescription" label="Please describe the headache?" required error={errors.neuroHeadacheDescription}>
                    <TextArea name="neuroHeadacheDescription" required rows={3} />
                  </Field>
                  <Field id="neuroHeadacheProgression" label="Please describe if the headache is: getting better, worse, or the same since onset?" required error={errors.neuroHeadacheProgression}>
                    <TextInput name="neuroHeadacheProgression" required />
                  </Field>
                  <Field id="neuroHeadacheConstancy" label="Is the headache...?" required error={errors.neuroHeadacheConstancy}>
                    <RadioGroup name="neuroHeadacheConstancy" options={['Constant', 'Intermittent']} required />
                  </Field>
                  <Field id="neuroHeadacheBetter" label="What makes the headache better?" required error={errors.neuroHeadacheBetter}>
                    <TextInput name="neuroHeadacheBetter" required />
                  </Field>
                  <Field id="neuroHeadacheWorse" label="Is the headache worse...?" required error={errors.neuroHeadacheWorse}>
                    <RadioGroup name="neuroHeadacheWorse" options={['In the morning', 'In the evening', 'Unsure']} required />
                  </Field>
                </>
              )}
              <Field id="neuroHistoryOfTrauma" label="Any history of trauma?" required error={errors.neuroHistoryOfTrauma}>
                <RadioGroup name="neuroHistoryOfTrauma" options={['Yes', 'No']} required />
              </Field>
              {sub.neuroTraumaHowLongAgo(f) && (
                <Field id="neuroTraumaHowLongAgo" label="How long ago was the trauma?" error={errors.neuroTraumaHowLongAgo}>
                  <TextInput name="neuroTraumaHowLongAgo" />
                </Field>
              )}
              <Field id="neuroLightBothersEyes" label="Does light bother the patient's eyes?" required error={errors.neuroLightBothersEyes}>
                <RadioGroup name="neuroLightBothersEyes" options={['Yes', 'No']} required />
              </Field>
              <div className="flk-subsection-label">Seizures</div>
              <Field id="neuroHasSeizures" label="Is the patient experiencing seizures?" required error={errors.neuroHasSeizures}>
                <RadioGroup name="neuroHasSeizures" options={['Yes', 'No']} required />
              </Field>
              {sub.neuroSeizureDetails(f) && (
                <>
                  <Field id="neuroSeizureOccurred" label="Did the patient have a seizure?" required error={errors.neuroSeizureOccurred}>
                    <RadioGroup name="neuroSeizureOccurred" options={['Yes', 'No', 'Maybe']} required />
                  </Field>
                  <Field id="neuroSeizureDescription" label="If so, describe the seizure activity?" required error={errors.neuroSeizureDescription}>
                    <TextArea name="neuroSeizureDescription" required rows={3} />
                  </Field>
                </>
              )}
              <Field id="neuroHistoryOfSeizures" label="Does the patient have history of seizures?" required error={errors.neuroHistoryOfSeizures}>
                <RadioGroup name="neuroHistoryOfSeizures" options={['Yes', 'No']} required />
              </Field>
              {sub.neuroSeizureHistoryDetails(f) && (
                <>
                  <Field id="neuroSeizuresGettingWorse" label="Are the seizures getting worse?" error={errors.neuroSeizuresGettingWorse}>
                    <RadioGroup name="neuroSeizuresGettingWorse" options={['Yes', 'No', 'No change']} />
                  </Field>
                  {f.neuroSeizuresGettingWorse === 'Yes' && (
                    <Field id="neuroSeizuresWorseDescription" label="Describe how the seizures are getting worse?" error={errors.neuroSeizuresWorseDescription}>
                      <TextArea name="neuroSeizuresWorseDescription" rows={3} />
                    </Field>
                  )}
                  <Field id="neuroSeizuresPerDay" label="If applicable, how many seizures a day is the patient having?" error={errors.neuroSeizuresPerDay}>
                    <TextInput name="neuroSeizuresPerDay" />
                  </Field>
                  <Field id="neuroNormalSeizureCount" label="If multiple, how many is the norm?" error={errors.neuroNormalSeizureCount}>
                    <TextInput name="neuroNormalSeizureCount" />
                  </Field>
                </>
              )}
              <Field id="neuroHasNeurologist" label="Does the patient currently have a neurologist?" required error={errors.neuroHasNeurologist}>
                <RadioGroup name="neuroHasNeurologist" options={['Yes', 'No']} required />
              </Field>
              {sub.neuroNeurologistName(f) && (
                <Field id="neuroNeurologistName" label="Who is the neurologist?" error={errors.neuroNeurologistName}>
                  <TextInput name="neuroNeurologistName" />
                </Field>
              )}
              <Field id="neuroOnAntiepileptics" label="Is the patient on any antiepileptics?" required error={errors.neuroOnAntiepileptics}>
                <RadioGroup name="neuroOnAntiepileptics" options={['Yes', 'No']} required />
              </Field>
              {sub.neuroAntiepilepticsList(f) && (
                <Field id="neuroAntiepilepticsList" label="If taking antiepileptics, please list medication and dosage & frequency?" error={errors.neuroAntiepilepticsList}>
                  <TextArea name="neuroAntiepilepticsList" rows={3} />
                </Field>
              )}
              <Field id="neuroHistoryOfTrauma2" label="Any history of trauma/hitting head?" required error={errors.neuroHistoryOfTrauma2}>
                <RadioGroup name="neuroHistoryOfTrauma2" options={['Yes', 'No']} required />
              </Field>
              {sub.neuroTrauma2HowLongAgo(f) && (
                <Field id="neuroTrauma2HowLongAgo" label="If history of trauma, how long ago?" error={errors.neuroTrauma2HowLongAgo}>
                  <TextInput name="neuroTrauma2HowLongAgo" />
                </Field>
              )}
              <div className="flk-subsection-label">Associated GI Symptoms</div>
              <Field id="neuroFeelsNauseous" label="Do you feel nauseous?" required error={errors.neuroFeelsNauseous}>
                <RadioGroup name="neuroFeelsNauseous" options={['Yes', 'No']} required />
              </Field>
              {sub.neuroNauseaDescription(f) && (
                <Field id="neuroNauseaDescription" label="If you feel nauseous, please describe when?" error={errors.neuroNauseaDescription}>
                  <TextInput name="neuroNauseaDescription" />
                </Field>
              )}
              <Field id="neuroHasVomiting" label="Does the patient have vomiting?" required error={errors.neuroHasVomiting}>
                <RadioGroup name="neuroHasVomiting" options={['Yes', 'No']} required />
              </Field>
              {sub.neuroWhenVomiting(f) && (
                <Field id="neuroWhenVomiting" label="When is the patient vomiting?" required error={errors.neuroWhenVomiting}>
                  <RadioGroup name="neuroWhenVomiting" options={['Related to meals', 'Unrelated to meals', 'With coughing', 'Other']} required />
                </Field>
              )}
              <Field id="neuroVisualChanges" label="Is the patient having any visual changes?" required error={errors.neuroVisualChanges}>
                <RadioGroup name="neuroVisualChanges" options={['Yes', 'No']} required />
              </Field>
              {sub.neuroVisualChangesDescription(f) && (
                <Field id="neuroVisualChangesDescription" label="Please describe the visual changes?" error={errors.neuroVisualChangesDescription}>
                  <TextArea name="neuroVisualChangesDescription" rows={3} />
                </Field>
              )}
            </section>
          )}

          {has('Musculoskeletal') && (
            <section className="flk-section flk-section--system">
              <SectionHeader number="9" title="Musculoskeletal" />
              <Field id="musculoPainLocation" label="Describe location of the pain" required error={errors.musculoPainLocation}>
                <TextArea name="musculoPainLocation" required rows={3} />
              </Field>
              <Field id="musculoPainDescription" label="Describe the pain (i.e. sharp, dull, achy, constant, intermittent, if lower extremity can you bear weight)" required error={errors.musculoPainDescription}>
                <TextArea name="musculoPainDescription" required rows={3} />
              </Field>
              <Field id="musculoHistoryOfTrauma" label="Any history of trauma?" required error={errors.musculoHistoryOfTrauma}>
                <RadioGroup name="musculoHistoryOfTrauma" options={['Yes', 'No']} required />
              </Field>
              {sub.musculoTraumaHowLongAgo(f) && (
                <Field id="musculoTraumaHowLongAgo" label="How long ago was the trauma?" error={errors.musculoTraumaHowLongAgo}>
                  <TextInput name="musculoTraumaHowLongAgo" />
                </Field>
              )}
              <Field id="musculoHasSeenForPain" label="Has the patient seen anyone for pain?" required error={errors.musculoHasSeenForPain}>
                <RadioGroup name="musculoHasSeenForPain" options={['Yes', 'No']} required />
              </Field>
              {sub.musculoWhoSeenForPain(f) && (
                <Field id="musculoWhoSeenForPain" label="Who has the patient seen for pain?" required error={errors.musculoWhoSeenForPain}>
                  <TextInput name="musculoWhoSeenForPain" required />
                </Field>
              )}
              <Field id="musculoPainBetter" label="What makes the pain better?" error={errors.musculoPainBetter}>
                <TextInput name="musculoPainBetter" />
              </Field>
              <Field id="musculoPainWorse" label="What makes the pain worse?" error={errors.musculoPainWorse}>
                <TextInput name="musculoPainWorse" />
              </Field>
              <div className="flk-grid-2">
                <Field id="musculoWeakness" label="Does the patient have weakness?" required error={errors.musculoWeakness}>
                  <RadioGroup name="musculoWeakness" options={['Yes', 'No']} required />
                </Field>
                <Field id="musculoNumbness" label="Does the patient have numbness?" required error={errors.musculoNumbness}>
                  <RadioGroup name="musculoNumbness" options={['Yes', 'No']} required />
                </Field>
                <Field id="musculoCramping" label="Does the patient have cramping?" required error={errors.musculoCramping}>
                  <RadioGroup name="musculoCramping" options={['Yes', 'No']} required />
                </Field>
                <Field id="musculoTingling" label="Does the patient have tingling?" required error={errors.musculoTingling}>
                  <RadioGroup name="musculoTingling" options={['Yes', 'No']} required />
                </Field>
                <Field id="musculoSwelling" label="Does the patient have swelling?" required error={errors.musculoSwelling}>
                  <RadioGroup name="musculoSwelling" options={['Yes', 'No']} required />
                </Field>
                <Field id="musculoDeformity" label="Does the patient have deformity in area?" required error={errors.musculoDeformity}>
                  <RadioGroup name="musculoDeformity" options={['Yes', 'No']} required />
                </Field>
              </div>
            </section>
          )}

          {/* ── Submit ────────────────────────────────────── */}
          <div className="flk-submit-area">
            <p className="flk-submit-note">
              By submitting this form, you confirm that the information provided is accurate to the best of your knowledge.
            </p>
            <button type="submit" className="flk-btn-submit" disabled={submitting}>
              {submitting ? 'Submitting…' : 'Submit Intake Form'}
            </button>
          </div>

        </form>
      </div>
    </>
  );
}

// ─── Styles ───────────────────────────────────────────────────
const CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .flk-wrap {
    min-height: 100vh;
    background: #f0f4f8;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, sans-serif;
    color: #1a2332;
    padding: 2rem 1rem 4rem;
  }

  .flk-header {
    max-width: 760px;
    margin: 0 auto 2rem;
    text-align: center;
    padding: 2.5rem 2rem 2rem;
    background: linear-gradient(135deg, #1e6fa5 0%, #27a5c4 100%);
    border-radius: 16px;
    color: #fff;
    box-shadow: 0 4px 24px rgba(30,111,165,0.18);
  }
  .flk-header-title { font-size: 2rem; font-weight: 800; letter-spacing: -0.5px; margin-bottom: 0.25rem; }
  .flk-header-subtitle { font-size: 1.15rem; font-weight: 500; opacity: 0.92; margin-bottom: 0.75rem; }
  .flk-header-note { font-size: 0.875rem; opacity: 0.82; }

  .flk-form { max-width: 760px; margin: 0 auto; }

  .flk-alert {
    max-width: 760px; margin: 0 auto 1.25rem;
    background: #fff3cd; border-left: 4px solid #f59e0b;
    color: #92400e; padding: 0.875rem 1.25rem;
    border-radius: 8px; font-size: 0.9rem; font-weight: 500;
  }
  .flk-alert--danger { background: #fee2e2; border-left-color: #ef4444; color: #991b1b; }

  .flk-section {
    background: #fff; border-radius: 14px; padding: 2rem;
    margin-bottom: 1.5rem; box-shadow: 0 2px 12px rgba(0,0,0,0.06);
    display: flex; flex-direction: column; gap: 1.25rem;
  }
  .flk-section--intro {
    background: linear-gradient(135deg, #e8f4fd 0%, #d1ecf5 100%);
    border: 1px solid #bee3f8;
  }
  .flk-section--intro .flk-section-title { color: #1e6fa5; }
  .flk-section--intro .flk-section-desc { color: #2d6a8a; }
  .flk-section--system { border-left: 4px solid #1e6fa5; }

  .flk-section-header {
    display: flex; align-items: flex-start; gap: 0.875rem;
    padding-bottom: 1.25rem; border-bottom: 2px solid #e8f0f7;
  }
  .flk-section--intro .flk-section-header { border-bottom-color: #bee3f8; }

  .flk-section-badge {
    flex-shrink: 0; width: 2rem; height: 2rem;
    background: #1e6fa5; color: #fff; border-radius: 50%;
    font-size: 0.875rem; font-weight: 700;
    display: flex; align-items: center; justify-content: center; margin-top: 2px;
  }
  .flk-section-title { font-size: 1.25rem; font-weight: 700; color: #1a2332; line-height: 1.3; }
  .flk-section-desc { margin-top: 0.5rem; font-size: 0.9rem; color: #4a6079; line-height: 1.6; }

  .flk-subsection-label {
    font-size: 0.8rem; font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.08em; color: #1e6fa5;
    padding-bottom: 0.5rem; border-bottom: 1px solid #e8f0f7;
    margin-top: 0.25rem;
  }

  /* ── System Checklist ── */
  .flk-checklist-prompt {
    font-size: 0.95rem; color: #2d3748; line-height: 1.6;
  }
  .flk-checklist {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 0.625rem;
  }
  .flk-check-label {
    display: flex; align-items: center; gap: 0.625rem;
    padding: 0.75rem 1rem;
    border: 2px solid #d0dde9; border-radius: 10px;
    cursor: pointer; font-size: 0.9rem; color: #2d3748; font-weight: 500;
    background: #fff;
    transition: border-color 0.15s, background 0.15s, color 0.15s;
    user-select: none;
  }
  .flk-check-label:hover { border-color: #1e6fa5; background: #f0f7ff; }
  .flk-check-label--selected {
    border-color: #1e6fa5; background: #e8f4fd; color: #1e6fa5; font-weight: 600;
  }
  .flk-checkbox { display: none; }
  .flk-check-icon {
    flex-shrink: 0; width: 1.25rem; height: 1.25rem;
    border: 2px solid #b0c4d8; border-radius: 4px;
    background: #fff; display: flex; align-items: center; justify-content: center;
    font-size: 0.8rem; font-weight: 700; color: #1e6fa5;
    transition: border-color 0.12s, background 0.12s;
  }
  .flk-check-label--selected .flk-check-icon {
    border-color: #1e6fa5; background: #1e6fa5; color: #fff;
  }
  .flk-checklist-hint {
    font-size: 0.85rem; color: #1e6fa5; font-weight: 500;
    background: #e8f4fd; padding: 0.625rem 1rem; border-radius: 8px;
    border-left: 3px solid #1e6fa5;
  }

  /* ── Fields ── */
  .flk-field { display: flex; flex-direction: column; gap: 0.5rem; }

  .flk-label { font-size: 0.9rem; font-weight: 600; color: #2d3748; line-height: 1.4; }
  .flk-required { color: #e53e3e; }

  .flk-input {
    width: 100%; padding: 0.625rem 0.875rem;
    border: 1.5px solid #d0dde9; border-radius: 8px;
    font-size: 0.9rem; color: #1a2332; background: #fff;
    transition: border-color 0.15s, box-shadow 0.15s;
    outline: none; font-family: inherit; resize: vertical;
  }
  .flk-input:focus { border-color: #1e6fa5; box-shadow: 0 0 0 3px rgba(30,111,165,0.12); }
  .flk-input--error { border-color: #e53e3e; background: #fff5f5; }
  .flk-input--error:focus { border-color: #e53e3e; box-shadow: 0 0 0 3px rgba(229,62,62,0.12); }

  .flk-radio-group { display: flex; flex-wrap: wrap; gap: 0.5rem 0.75rem; }
  .flk-radio-group--error .flk-radio-label { color: #c53030; }
  .flk-radio-label {
    display: flex; align-items: center; gap: 0.4rem;
    font-size: 0.875rem; color: #2d3748; cursor: pointer; user-select: none;
    padding: 0.35rem 0.75rem;
    border: 1.5px solid #d0dde9; border-radius: 6px; background: #fff;
    transition: border-color 0.12s, background 0.12s;
  }
  .flk-radio-label:hover { border-color: #1e6fa5; background: #f0f7ff; }
  .flk-radio-label input[type="radio"] { accent-color: #1e6fa5; width: 1rem; height: 1rem; cursor: pointer; }
  .flk-radio-label:has(input:checked) { border-color: #1e6fa5; background: #e8f4fd; color: #1e6fa5; font-weight: 600; }

  .flk-error-msg { font-size: 0.8rem; color: #e53e3e; font-weight: 500; }

  .flk-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  @media (max-width: 560px) { .flk-grid-2 { grid-template-columns: 1fr; } }

  .flk-submit-area { max-width: 760px; margin: 0 auto; text-align: center; padding: 2rem 1rem; }
  .flk-submit-note { font-size: 0.85rem; color: #4a6079; margin-bottom: 1.25rem; line-height: 1.6; }
  .flk-btn-submit {
    display: inline-block; padding: 0.875rem 3rem;
    background: linear-gradient(135deg, #1e6fa5 0%, #27a5c4 100%);
    color: #fff; font-size: 1.05rem; font-weight: 700;
    border: none; border-radius: 10px; cursor: pointer;
    transition: opacity 0.15s, transform 0.1s, box-shadow 0.15s;
    box-shadow: 0 4px 16px rgba(30,111,165,0.28); letter-spacing: 0.02em;
  }
  .flk-btn-submit:hover:not(:disabled) { opacity: 0.92; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(30,111,165,0.32); }
  .flk-btn-submit:active:not(:disabled) { transform: translateY(0); }
  .flk-btn-submit:disabled { opacity: 0.65; cursor: not-allowed; }

  .flk-success {
    max-width: 520px; margin: 4rem auto; background: #fff;
    border-radius: 16px; padding: 3rem 2.5rem; text-align: center;
    box-shadow: 0 4px 24px rgba(0,0,0,0.08);
  }
  .flk-success-icon {
    width: 4rem; height: 4rem;
    background: linear-gradient(135deg, #38a169, #48bb78);
    color: #fff; border-radius: 50%; font-size: 1.75rem;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 1.5rem; box-shadow: 0 4px 16px rgba(56,161,105,0.28);
  }
  .flk-success-title { font-size: 1.75rem; font-weight: 800; color: #1a2332; margin-bottom: 0.875rem; }
  .flk-success-body { color: #4a6079; line-height: 1.7; font-size: 0.95rem; }

  @media (max-width: 600px) {
    .flk-section { padding: 1.5rem 1.25rem; }
    .flk-header { padding: 2rem 1.25rem 1.5rem; }
    .flk-header-title { font-size: 1.6rem; }
    .flk-btn-submit { width: 100%; }
    .flk-checklist { grid-template-columns: 1fr; }
  }
`;
