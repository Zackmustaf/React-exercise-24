import { useState } from 'react';

const GRADE_LEVELS = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
const SUBJECTS = ['Mathematics', 'Science', 'English'];

const initialForm = {
  studentName: '',
  email: '',
  gradeLevel: '',
  subjects: [],
};

function validateField(name, value) {
  switch (name) {
    case 'studentName': {
      const trimmed = value.trim();
      if (!trimmed) return 'Student name cannot be empty.';
      if (trimmed.length < 2) return 'Student name must be at least 2 characters.';
      if (!/^[A-Za-z ]+$/.test(trimmed)) {
        return 'Only letters and spaces are allowed.';
      }
      return '';
    }
    case 'email': {
      const trimmed = value.trim();
      if (!trimmed) return 'Email cannot be empty.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return 'Please enter a valid email address (example@domain.com).';
      }
      return '';
    }
    case 'gradeLevel':
      return value ? '' : 'Please select a grade level.';
    case 'subjects':
      return Array.isArray(value) && value.length > 0
        ? ''
        : 'Please select at least one subject.';
    default:
      return '';
  }
}

function validateForm(values) {
  return ['studentName', 'email', 'gradeLevel', 'subjects'].reduce((acc, key) => {
    const err = validateField(key, values[key]);
    if (err) acc[key] = err;
    return acc;
  }, {});
}

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextForm = { ...form, [name]: value };
    setForm(nextForm);
    setTouched((prev) => ({ ...prev, [name]: true }));

    const errorMessage = validateField(name, value);
    setErrors((prev) => {
      const next = { ...prev };
      if (errorMessage) next[name] = errorMessage;
      else delete next[name];
      return next;
    });
  };

  const handleSubjectToggle = (subject) => {
    const exists = form.subjects.includes(subject);
    const nextSubjects = exists
      ? form.subjects.filter((item) => item !== subject)
      : [...form.subjects, subject];

    setForm((prev) => ({ ...prev, subjects: nextSubjects }));
    setTouched((prev) => ({ ...prev, subjects: true }));

    const errorMessage = validateField('subjects', nextSubjects);
    setErrors((prev) => {
      const next = { ...prev };
      if (errorMessage) next.subjects = errorMessage;
      else delete next.subjects;
      return next;
    });
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const errorMessage = validateField(name, form[name]);
    setErrors((prev) => {
      const next = { ...prev };
      if (errorMessage) next[name] = errorMessage;
      else delete next[name];
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    setErrors(validationErrors);
    setTouched({
      studentName: true,
      email: true,
      gradeLevel: true,
      subjects: true,
    });

    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      studentName: form.studentName.trim(),
      email: form.email.trim(),
      gradeLevel: form.gradeLevel,
      subjects: form.subjects,
    };

    console.log('Student Registration Data:', payload);
    alert(
      `Registration Successful!\n\nName: ${payload.studentName}\nEmail: ${payload.email}\nGrade Level: ${payload.gradeLevel}\nSubjects: ${payload.subjects.join(', ')}`
    );

    setForm(initialForm);
    setErrors({});
    setTouched({});
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="mx-auto max-w-xl rounded-xl bg-white p-6 sm:p-8 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900">
          Student Registration Form
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Fill out the form below. Fields validate in real time.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          {/* Student Name */}
          <div>
            <label
              htmlFor="studentName"
              className="block text-sm font-medium text-slate-800 mb-1"
            >
              Student Name *
            </label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              value={form.studentName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Zakariye Ali"
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                errors.studentName && touched.studentName
                  ? 'border-red-500 focus:ring-red-200'
                  : 'border-slate-300 focus:ring-indigo-200'
              }`}
            />
            {errors.studentName && touched.studentName && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.studentName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-800 mb-1"
            >
              Email Address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="zakariye@example.com"
              className={`w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                errors.email && touched.email
                  ? 'border-red-500 focus:ring-red-200'
                  : 'border-slate-300 focus:ring-indigo-200'
              }`}
            />
            {errors.email && touched.email && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          {/* Grade Level */}
          <div>
            <label
              htmlFor="gradeLevel"
              className="block text-sm font-medium text-slate-800 mb-1"
            >
              Grade Level *
            </label>
            <select
              id="gradeLevel"
              name="gradeLevel"
              value={form.gradeLevel}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full rounded-lg border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
                errors.gradeLevel && touched.gradeLevel
                  ? 'border-red-500 focus:ring-red-200'
                  : 'border-slate-300 focus:ring-indigo-200'
              }`}
            >
              <option value="">Select grade level...</option>
              {GRADE_LEVELS.map((grade) => (
                <option key={grade} value={grade}>
                  {grade}
                </option>
              ))}
            </select>
            {errors.gradeLevel && touched.gradeLevel && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {errors.gradeLevel}
              </p>
            )}
          </div>

          {/* Subject Interests */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-slate-800">
              Subject Interests *
            </legend>
            <div className="flex flex-wrap gap-4 pt-1">
              {SUBJECTS.map((subject) => {
                const checked = form.subjects.includes(subject);
                return (
                  <label
                    key={subject}
                    className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleSubjectToggle(subject)}
                      className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    <span>{subject}</span>
                  </label>
                );
              })}
            </div>
            {errors.subjects && touched.subjects && (
              <p className="text-xs font-medium text-red-600">
                {errors.subjects}
              </p>
            )}
          </fieldset>

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Register Student
          </button>
        </form>
      </div>
    </div>
  );
}