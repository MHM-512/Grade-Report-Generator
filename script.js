const scoreA = 'A';
const scoreB = 'B';
const scoreC = 'C';
const scoreD = 'D';
const scoreF = 'F';

const getLetterGrade = (score) => {
    // if (score >= 100) {
    //     return scoreA
    // } else if (score >= 80) {
    //     return scoreB
    // } else if (score >= 60) {
    //     return scoreC
    // } else if (score >= 40) {
    //     return scoreD
    // } else if (score <= 20) {
    //     return scoreF 
    // }
    if (score >= 90) return scoreA;
    if (score >= 80) return scoreB;
    if (score >= 70) return scoreC;
    if (score >= 60) return scoreD;
    if (score <= 50) return scoreF;

}
const hasPassed = (score) => {
    return score >= 60;

}
const getFeedback = (grade) => {
    if (grade === scoreA) return 'Excellent work';
    if (grade === scoreB) return 'Great job';
    if (grade === scoreC) return 'You passed';
    if (grade === scoreD) return 'You passed';
     return 'Keep practicing';

}
const createGradeReport = (name, score) => {
    const grade = getLetterGrade(score);
    const passed = hasPassed(score);
    const feedback = getFeedback(grade);

    return {
        name,
        score,
        grade,
        passed,
        feedback
    };
};
console.log(createGradeReport('Ava', 92));
console.log(createGradeReport('Ava', 92));
console.log(createGradeReport('Noah', 48));
console.log(createGradeReport('Mina', 75));
console.log(createGradeReport('Sam', 60));