(() => {
  const categories = [
    {
      id: 'pre-primary-cbc',
      name: 'Pre-Primary (CBC)',
      icon: '🧸',
      educationLevelId: 'pre-primary',
      curriculumId: 'cbc-kenya',
      gradeIds: ['pp1', 'pp2'],
      catalogueLevels: ['pp1', 'pp2']
    },
    {
      id: 'primary-cbc',
      name: 'Primary (CBC)',
      icon: '🎒',
      educationLevelId: 'primary',
      curriculumId: 'cbc-kenya',
      gradeIds: Array.from({ length: 6 }, (_, index) => `primary-grade-${index + 1}`),
      catalogueLevels: ['primary']
    },
    {
      id: 'junior-secondary-cbc',
      name: 'Junior Secondary (CBC)',
      icon: '🔬',
      educationLevelId: 'secondary',
      curriculumId: 'cbc-kenya',
      gradeIds: [7, 8, 9].map(number => `cbc-grade-${number}`),
      catalogueLevels: ['junior-secondary']
    },
    {
      id: 'senior-secondary-cbc',
      name: 'Senior Secondary (CBC)',
      icon: '🏛️',
      educationLevelId: 'secondary',
      curriculumId: 'cbc-kenya',
      gradeIds: [10, 11, 12].map(number => `cbc-grade-${number}`),
      catalogueLevels: ['senior-secondary']
    },
    {
      id: 'secondary-844',
      name: '8-4-4 Secondary (Forms 1-4)',
      icon: '📘',
      educationLevelId: 'secondary',
      curriculumId: '844-kenya',
      gradeIds: [1, 2, 3, 4].map(number => `844-form-${number}`),
      catalogueLevels: ['8-4-4']
    },
    {
      id: 'college-tvet',
      name: 'College / TVET',
      icon: '🛠️',
      educationLevelId: '',
      curriculumId: '',
      gradeIds: [],
      catalogueLevels: []
    },
    {
      id: 'university',
      name: 'University (Years 1-4)',
      icon: '🎓',
      educationLevelId: 'university',
      curriculumId: 'university-studies',
      gradeIds: ['university-year-1', 'university-year-2', 'university-year-3', 'university-year-4'],
      catalogueLevels: ['undergraduate']
    }
  ];
  const categoryById = new Map(categories.map(item => [item.id, item]));
  const normalizeName = value => String(value || '').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').trim().toLocaleLowerCase().replace(/[^a-z0-9]+/g, ' ');

  function getCategory(id) {
    return categoryById.get(id) || null;
  }

  function categoryForEducation(preferences = {}) {
    const saved = getCategory(preferences.categoryId);
    if (saved && (!saved.educationLevelId ||
      (saved.educationLevelId === preferences.levelId &&
        saved.curriculumId === preferences.curriculumId &&
        (!preferences.gradeId || saved.gradeIds.includes(preferences.gradeId))))) return saved;

    if (preferences.levelId === 'pre-primary' && preferences.curriculumId === 'cbc-kenya') return getCategory('pre-primary-cbc');
    if (preferences.levelId === 'primary' && preferences.curriculumId === 'cbc-kenya') return getCategory('primary-cbc');
    if (preferences.levelId === 'university' && preferences.curriculumId === 'university-studies') return getCategory('university');
    if (preferences.levelId !== 'secondary') return null;
    if (preferences.curriculumId === '844-kenya') return getCategory('secondary-844');
    if (preferences.curriculumId !== 'cbc-kenya') return null;

    const grade = window.AtlasEducation.getById(window.AtlasEducation.grades, preferences.gradeId);
    if (grade?.stage === 'Junior School') return getCategory('junior-secondary-cbc');
    if (grade?.stage === 'Senior School') return getCategory('senior-secondary-cbc');
    return null;
  }

  function getGrades(categoryId) {
    const category = getCategory(categoryId);
    if (!category || !category.educationLevelId) return [];
    return category.gradeIds.map(id => window.AtlasEducation.getById(window.AtlasEducation.grades, id)).filter(Boolean);
  }

  function createSubject(subject) {
    return {
      id: subject.id,
      name: subject.name,
      icon: subject.icon || '📘',
      description: subject.description || '',
      topics: [],
      sources: [],
      hierarchy: null,
      verificationStatus: 'unverified'
    };
  }

  function getSubjects(categoryId) {
    const category = getCategory(categoryId);
    if (!category) return [];
    const byName = new Map();
    const ensureSubject = source => {
      const key = normalizeName(source.name);
      if (!key) return null;
      if (!byName.has(key)) byName.set(key, createSubject(source));
      const result = byName.get(key);
      if (!result.icon && source.icon) result.icon = source.icon;
      if (!result.description && source.description) result.description = source.description;
      return result;
    };

    if (categoryId === 'university') {
      for (const faculty of window.AtlasEducation.university) {
        for (const programme of faculty.programmes || []) {
          for (const unit of programme.units || []) {
            const result = ensureSubject(unit);
            if (!result) continue;
            result.sources.push({ system: 'education-data', id: unit.id });
            result.hierarchy = {
              faculty: faculty.name,
              programme: programme.name,
              yearId: unit.academicYearId,
              semesterId: unit.semesterId
            };
            for (const topic of unit.topics || []) {
              result.topics.push({
                id: topic.id,
                name: topic.name,
                description: topic.description || '',
                gradeId: unit.academicYearId,
                source: 'education-data',
                verificationStatus: 'unverified'
              });
            }
          }
        }
      }
    } else {
      const validGradeIds = new Set(category.gradeIds);
      for (const source of window.AtlasEducation.subjects) {
        const matchingGradeIds = (source.gradeIds || []).filter(id => validGradeIds.has(id));
        if (!matchingGradeIds.length) continue;
        const result = ensureSubject(source);
        result.sources.push({ system: 'education-data', id: source.id });
        for (const topic of source.topics || []) {
          result.topics.push({
            id: topic.id,
            name: topic.name,
            description: topic.description || '',
            gradeIds: matchingGradeIds,
            source: 'education-data',
            verificationStatus: 'unverified'
          });
        }
      }
    }

    for (const source of window.SubjectCatalogue.allSubjects()) {
      if (!category.catalogueLevels.includes(source.level)) continue;
      const result = ensureSubject(source);
      if (!result) continue;
      result.sources.push({ system: 'subject-catalogue', id: source.id });
      result.catalogueSubjectId ||= source.id;
      for (const specialization of source.specializations || []) {
        for (const course of specialization.courses || []) {
          for (const topic of course.subtopics || []) {
            result.topics.push({
              id: topic.id,
              name: topic.name,
              description: topic.description || '',
              courseName: course.name,
              specializationName: specialization.name,
              source: 'subject-catalogue',
              verificationStatus: 'unverified'
            });
          }
        }
      }
    }

    for (const subject of byName.values()) {
      const seen = new Set();
      subject.topics = subject.topics.filter(topic => {
        const key = `${topic.source}:${topic.id}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      if (subject.hierarchy?.programme !== 'Software Engineering') {
        subject.topics.sort((left, right) => left.name.localeCompare(right.name));
      }
    }
    return [...byName.values()].sort((left, right) => left.name.localeCompare(right.name));
  }

  function getUniversityStructure() {
    return window.AtlasEducation.university.map(faculty => ({
      id: faculty.id,
      name: faculty.name,
      programmes: (faculty.programmes || []).map(programme => ({
        id: programme.id,
        name: programme.name,
        years: [...new Set((programme.units || []).map(unit => unit.academicYearId))].sort().map(yearId => ({
          id: yearId,
          name: window.AtlasEducation.getById(window.AtlasEducation.grades, yearId)?.name || yearId,
          semesters: [...new Set(programme.units.filter(unit => unit.academicYearId === yearId).map(unit => unit.semesterId))]
            .sort().map(semesterId => ({
              id: semesterId,
              name: `Semester ${semesterId.slice(-1)}`,
              units: programme.units.filter(unit => unit.academicYearId === yearId && unit.semesterId === semesterId)
                .map(unit => ({
                  id: unit.id,
                  name: unit.name,
                  description: unit.description || '',
                  topics: (unit.topics || []).map(topic => ({ ...topic, verificationStatus: 'unverified' }))
                }))
            }))
        }))
      }))
    }));
  }

  function getQuizCategoryIds(categoryId, availableIds = ['math', 'code', 'science', 'history']) {
    const subjects = getSubjects(categoryId);
    const names = subjects.map(subject => normalizeName(subject.name));
    const categoryMatches = {
      math: /math|statistics|quantitative/,
      code: /computer|computing|software|programming|pre technical|digital|information technology/,
      science: /science|biology|chemistry|physics|agriculture|environment|health/,
      history: /history|geography|social studies|government/
    };
    return availableIds.filter(id => categoryMatches[id] && names.some(name => categoryMatches[id].test(name)));
  }

  window.AtlasCurriculum = Object.freeze({
    categories,
    getCategory,
    categoryForEducation,
    getGrades,
    getSubjects,
    getUniversityStructure,
    getQuizCategoryIds
  });
})();
