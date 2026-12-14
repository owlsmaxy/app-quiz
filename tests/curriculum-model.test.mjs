import assert from 'node:assert/strict';
import test from 'node:test';

globalThis.window = globalThis;
globalThis.localStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {}
};

await import('../education-data.js');
await import('../subject-catalogue.js');
await import('../curriculum-model.js');

const curriculum = globalThis.AtlasCurriculum;

test('curriculum categories map existing education preferences to a single category', () => {
  assert.equal(curriculum.categoryForEducation({
    levelId: 'primary',
    curriculumId: 'cbc-kenya'
  }).id, 'primary-cbc');
  assert.equal(curriculum.categoryForEducation({
    levelId: 'secondary',
    curriculumId: 'cbc-kenya',
    gradeId: 'cbc-grade-8'
  }).id, 'junior-secondary-cbc');
  assert.equal(curriculum.categoryForEducation({
    levelId: 'secondary',
    curriculumId: 'cbc-kenya',
    gradeId: 'cbc-grade-11'
  }).id, 'senior-secondary-cbc');
  assert.equal(curriculum.categoryForEducation({
    categoryId: 'junior-secondary-cbc',
    levelId: 'secondary',
    curriculumId: 'cbc-kenya',
    gradeId: 'cbc-grade-11'
  }).id, 'senior-secondary-cbc');
  assert.equal(curriculum.categoryForEducation({
    levelId: 'secondary',
    curriculumId: '844-kenya',
    gradeId: '844-form-2'
  }).id, 'secondary-844');
});

test('school categories merge both existing subject sources without claiming verification', () => {
  const primarySubjects = curriculum.getSubjects('primary-cbc');
  const mathematics = primarySubjects.find(subject => subject.name === 'Mathematics');

  assert.ok(mathematics);
  assert.ok(mathematics.sources.some(source => source.system === 'education-data'));
  assert.ok(mathematics.sources.some(source => source.system === 'subject-catalogue'));
  assert.ok(mathematics.topics.length > 0);
  assert.equal(mathematics.verificationStatus, 'unverified');
  assert.ok(mathematics.topics.every(topic => topic.verificationStatus === 'unverified'));
  assert.ok(curriculum.getGrades('primary-cbc').every(grade => grade.curriculumId === 'cbc-kenya'));
  assert.ok(curriculum.getSubjects('junior-secondary-cbc')
    .every(subject => !subject.sources.some(source => source.system === 'education-data') ||
      curriculum.categories.find(category => category.id === 'junior-secondary-cbc').gradeIds.some(id =>
        globalThis.AtlasEducation.getById(globalThis.AtlasEducation.grades, id)?.subjectIds.includes(
          subject.sources.find(source => source.system === 'education-data')?.id
        ))));
});

test('College/TVET stays an honest empty state when no matching curriculum source exists', () => {
  assert.deepEqual(curriculum.getSubjects('college-tvet'), []);
  assert.deepEqual(curriculum.getQuizCategoryIds('college-tvet'), []);
});

test('quiz categories follow the selected curriculum and exclude unrelated programming content', () => {
  const primaryQuizCategories = curriculum.getQuizCategoryIds('primary-cbc');

  assert.ok(primaryQuizCategories.includes('math'));
  assert.ok(primaryQuizCategories.includes('science'));
  assert.ok(!primaryQuizCategories.includes('code'));
});

test('university structure retains faculty, programme, year, semester and unit nesting', () => {
  const faculties = curriculum.getUniversityStructure();
  const unit = faculties.flatMap(faculty => faculty.programmes)
    .flatMap(programme => programme.years)
    .flatMap(year => year.semesters)
    .flatMap(semester => semester.units)[0];

  assert.ok(faculties.length > 0);
  assert.ok(faculties[0].programmes.length > 0);
  assert.match(faculties[0].programmes[0].years[0].name, /^Year \d$/);
  assert.match(faculties[0].programmes[0].years[0].semesters[0].name, /^Semester \d$/);
  assert.ok(unit.topics.length > 0);
  assert.equal(unit.topics[0].verificationStatus, 'unverified');
  assert.ok(curriculum.getQuizCategoryIds('university').includes('math'));
});
