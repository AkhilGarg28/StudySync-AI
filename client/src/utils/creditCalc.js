export const estimateUploadCredits = ({ difficulty = 'Intermediate', qualityScore = 50, studyDuration = 60 }) => {
  const baseMap = { Beginner: 15, Intermediate: 25, Advanced: 35 };
  let credits = baseMap[difficulty] ?? 20;
  if (qualityScore >= 80) credits += 15;
  else if (qualityScore >= 60) credits += 7;
  if (studyDuration >= 120) credits += 10;
  else if (studyDuration >= 60) credits += 5;
  return credits;
};
