import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Button from '../../ui/Button';
import { useCreateMcqs } from './useCreateMcqs';
import { updateMcqAPi } from '../../services/apiMcqs';
import { useState } from 'react';

function CreateMcqsForm({ setEditForm = {}, mcq = {}, setShowForm = {} }) {
  const { createMcq } = useCreateMcqs(mcq.examName);
  const { id } = mcq;
  const isEditSession = Boolean(id);

  // Sample / random exams
  const sampleExams = ['Math 101', 'History 202', 'Computer Science 301', 'English Grammar', 'Science Quiz'];
  const [selectedExamName, setSelectedExamName] = useState(mcq.examName || '');

  const onCancel = () => {
    setShowForm((show) => !show);
  };

  const initialValues = isEditSession
    ? {
        examName: mcq.examName || '',
        question: mcq.question || '',
        option1: mcq.options[0]?.optionTitle || '',
        option2: mcq.options[1]?.optionTitle || '',
        option3: mcq.options[2]?.optionTitle || '',
        option4: mcq.options[3]?.optionTitle || '',
        answer: mcq.answer || '',
        points: mcq.points || ''
      }
    : {
        examName: '',
        question: '',
        option1: '',
        option2: '',
        option3: '',
        option4: '',
        answer: '',
        points: ''
      };

  const validationSchema = Yup.object({
    examName: Yup.string().required('Required'),
    question: Yup.string().required('Required'),
    option1: Yup.string().required('Required'),
    option2: Yup.string().required('Required'),
    option3: Yup.string().required('Required'),
    option4: Yup.string().required('Required'),
    answer: Yup.string().required('Required'),
    points: Yup.number().required('Required').min(1, 'Points must be at least 1')
  });

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values, actions) => {
        const options = [values.option1, values.option2, values.option3, values.option4].map(
          (opt) => ({ optionTitle: opt })
        );

        const { examName, question, answer, points } = values;

        if (isEditSession) {
          updateMcqAPi({ id, question, options, answer, points });
        } else {
          createMcq({ examName, question, options, answer, points });
        }

        actions.resetForm({
          values: {
            examName: '',
            question: '',
            option1: '',
            option2: '',
            option3: '',
            option4: '',
            answer: '',
            points: ''
          }
        });

        setSelectedExamName('');
        setShowForm((show) => !show);
      }}
    >
      {({ values, setFieldValue }) => (
        <Form className="bg-white flex flex-col gap-6 p-8">
          {/* Exam Select Dropdown */}
          <div className="grid grid-cols-[0.5fr_1fr] items-center">
            <label htmlFor="examName" className="text-md font-medium">
              Select Exam
            </label>
            <div>
              <Field
                as="select"
                name="examName"
                className="w-full focus:outline-none border-2 border-slate-400 text-black p-2"
              >
                <option value="">-- Select Exam --</option>
                {sampleExams.map((exam, idx) => (
                  <option key={idx} value={exam}>
                    {exam}
                  </option>
                ))}
              </Field>
              <ErrorMessage name="examName" component="div" className="text-red-600 text-sm" />
            </div>
          </div>

          {/* Question */}
          <div className="grid grid-cols-[0.5fr_1fr] items-center">
            <label htmlFor="question" className="text-md font-medium">
              Question
            </label>
            <div>
              <Field
                name="question"
                type="text"
                className="w-full focus:outline-none border-2 border-slate-400 text-black p-2"
              />
              <ErrorMessage name="question" component="div" className="text-red-600 text-sm" />
            </div>
          </div>

          {/* Options */}
          {['option1', 'option2', 'option3', 'option4'].map((opt, idx) => (
            <div key={idx} className="grid grid-cols-[0.5fr_1fr] items-center">
              <label htmlFor={opt} className="text-md font-medium">
                Option {idx + 1}
              </label>
              <div>
                <Field
                  name={opt}
                  type="text"
                  className="w-full focus:outline-none border-2 border-slate-400 text-black p-2"
                />
                <ErrorMessage name={opt} component="div" className="text-red-600 text-sm" />
              </div>
            </div>
          ))}

          {/* Correct Answer */}
          <div className="grid grid-cols-[0.5fr_1fr] items-center">
            <label htmlFor="answer" className="text-md font-medium">
              Correct Answer
            </label>
            <div>
              <Field
                name="answer"
                type="text"
                className="w-full focus:outline-none border-2 border-slate-400 text-black p-2"
              />
              <ErrorMessage name="answer" component="div" className="text-red-600 text-sm" />
            </div>
          </div>

          {/* Points */}
          <div className="grid grid-cols-[0.5fr_1fr] items-center">
            <label htmlFor="points" className="text-md font-medium">
              Points
            </label>
            <div>
              <Field
                name="points"
                type="number"
                className="w-full focus:outline-none border-2 border-slate-400 text-black p-2"
              />
              <ErrorMessage name="points" component="div" className="text-red-600 text-sm" />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-6 self-end">
            <Button type="reset" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit">{isEditSession ? 'Update MCQ' : 'Create MCQ'}</Button>
          </div>
        </Form>
      )}
    </Formik>
  );
}

export default CreateMcqsForm;