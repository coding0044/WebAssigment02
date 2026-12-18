const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');

const router = express.Router();
const majors = ['CS', 'Math', 'Physics'];
const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);

function validationMessages(error) {
  if (error.name === 'ValidationError') {
    return Object.values(error.errors).map((item) => item.message);
  }
  if (error.name === 'CastError') return ['Please enter a valid age.'];
  return ['The student could not be saved. Check the form and try again.'];
}

function formValues(body = {}) {
  const age = body.age === '' || body.age == null ? undefined : Number(body.age);
  return {
    name: typeof body.name === 'string' ? body.name.trim() : '',
    age: Number.isNaN(age) ? body.age : age,
    grade: typeof body.grade === 'string' ? body.grade.trim() : '',
    major: typeof body.major === 'string' ? body.major : ''
  };
}

function validId(id) {
  return mongoose.isValidObjectId(id);
}

router.get('/', (req, res) => res.redirect('/students'));

router.get('/students', asyncHandler(async (req, res) => {
  const selectedMajor = typeof req.query.major === 'string' ? req.query.major : '';
  if (selectedMajor && !majors.includes(selectedMajor)) {
    req.flash('error', 'Choose a valid major to filter students.');
    return res.redirect('/students');
  }
  const filter = selectedMajor ? { major: selectedMajor } : {};
  const students = await Student.find(filter).sort({ name: 1 });
  res.render('students/index', { title: 'All Students', students, majors, selectedMajor });
}));

router.get('/students/new', (req, res) => {
  res.render('students/new', {
    title: 'Add Student',
    majors,
    student: { name: '', age: '', grade: '', major: '' },
    errors: []
  });
});

router.post('/students', asyncHandler(async (req, res) => {
  const student = new Student(formValues(req.body));
  try {
    await student.save();
    req.flash('success', `${student.name} was added successfully.`);
    return res.redirect('/students');
  } catch (error) {
    if (error.name !== 'ValidationError' && error.name !== 'CastError') throw error;
    return res.status(422).render('students/new', {
      title: 'Add Student', majors, student: formValues(req.body), errors: validationMessages(error)
    });
  }
}));

router.get('/students/:id/edit', asyncHandler(async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).render('error', { title: 'Invalid student ID', message: 'That student ID is not valid.' });
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).render('error', { title: 'Student not found', message: 'The requested student could not be found.' });
  res.render('students/edit', { title: 'Edit Student', student, majors, errors: [] });
}));

router.put('/students/:id', asyncHandler(async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).render('error', { title: 'Invalid student ID', message: 'That student ID is not valid.' });
  const values = formValues(req.body);
  try {
    await new Student(values).validate();
    const student = await Student.findByIdAndUpdate(req.params.id, values, {
      new: true, runValidators: true, returnDocument: 'after'
    });
    if (!student) return res.status(404).render('error', { title: 'Student not found', message: 'The requested student could not be found.' });
    req.flash('success', `${student.name} was updated successfully.`);
    return res.redirect(`/students/${student._id}`);
  } catch (error) {
    if (error.name !== 'ValidationError' && error.name !== 'CastError') throw error;
    const student = { ...values, _id: req.params.id };
    return res.status(422).render('students/edit', {
      title: 'Edit Student', student, majors, errors: validationMessages(error)
    });
  }
}));

router.delete('/students/:id', asyncHandler(async (req, res) => {
  if (!validId(req.params.id)) {
    req.flash('error', 'That student ID is not valid.');
    return res.redirect('/students');
  }
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) {
    req.flash('error', 'That student could not be found.');
    return res.redirect('/students');
  }
  req.flash('success', `${student.name} was deleted successfully.`);
  res.redirect('/students');
}));

router.get('/students/:id', asyncHandler(async (req, res) => {
  if (!validId(req.params.id)) return res.status(400).render('error', { title: 'Invalid student ID', message: 'That student ID is not valid.' });
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).render('error', { title: 'Student not found', message: 'The requested student could not be found.' });
  res.render('students/show', { title: student.name, student });
}));

module.exports = router;
