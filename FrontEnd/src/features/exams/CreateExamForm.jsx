import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { createExamApi } from '../../services/apiExams';
import { useSubjects } from '../subjects/useSubjects'; // Assuming a useSubjects hook exists

function CreateExamForm() {
    const queryClient = useQueryClient();
    const { isLoading: isLoadingSubjects, subjects } = useSubjects(); // Fetch subjects

    const { mutate: createExam, isLoading: isCreating } = useMutation({
        mutationFn: createExamApi,
        onSuccess: () => {
            toast.success('Exam created successfully');
            queryClient.invalidateQueries(['exams']);
        },
        onError: (err) => toast.error(err.message),
    });

    if (isLoadingSubjects) return <p>Loading subjects...</p>;

    return (
        <Formik
            initialValues={{
                subjectCode: '',
                name: '',
                description: '',
                totalMarks: '',
            }}
            validationSchema={Yup.object({
                subjectCode: Yup.string().required('Required'),
                name: Yup.string().required('Required'),
                description: Yup.string().required('Required'),
                totalMarks: Yup.number().required('Required').positive('Must be positive'),
            })}
            onSubmit={(values, actions) => {
                createExam(values);
                actions.resetForm();
            }}
        >
            <Form className="bg-white flex flex-col gap-6 p-8">
                <h2 className="text-2xl font-bold mb-4">Create New Exam</h2>

                <div className="grid grid-cols-[0.5fr_1fr] items-center">
                    <label htmlFor="subjectCode" className="text-md font-medium">Subject</label>
                    <div>
                        <Field as="select" name="subjectCode" className="w-full focus:outline-none border-2 border-slate-400 text-black">
                            <option value="">-- Select a Subject --</option>
                            {subjects?.map((subject) => (
                                <option key={subject.id} value={subject.subjectCode}>
                                    {subject.subjectName} ({subject.subjectCode})
                                </option>
                            ))}
                        </Field>
                        <ErrorMessage name="subjectCode" />
                    </div>
                </div>

                <div className="grid grid-cols-[0.5fr_1fr] items-center">
                    <label htmlFor="name" className="text-md font-medium">Exam Name</label>
                    <div>
                        <Field name="name" type="text" className="w-full focus:outline-none border-2 border-slate-400 text-white" />
                        <ErrorMessage name="name" />
                    </div>
                </div>

                <div className="grid grid-cols-[0.5fr_1fr] items-center">
                    <label htmlFor="description" className="text-md font-medium">Description</label>
                    <div>
                        <Field name="description" as="textarea" className="w-full focus:outline-none border-2 border-slate-400 text-white" />
                        <ErrorMessage name="description" />
                    </div>
                </div>

                <div className="grid grid-cols-[0.5fr_1fr] items-center">
                    <label htmlFor="totalMarks" className="text-md font-medium">Total Marks</label>
                    <div>
                        <Field name="totalMarks" type="number" className="w-full focus:outline-none border-2 border-slate-400 text-white" />
                        <ErrorMessage name="totalMarks" />
                    </div>
                </div>

                <div className="flex gap-6 self-end">
                    <Button type="submit" disabled={isCreating}>
                        {isCreating ? 'Creating...' : 'Create Exam'}
                    </Button>
                </div>
            </Form>
        </Formik>
    );
}

export default CreateExamForm;
