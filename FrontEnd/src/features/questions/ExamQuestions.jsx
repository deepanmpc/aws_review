import { useParams } from "react-router-dom";
import { useMcqs } from "./useMcqs";
import McqsTable from "./McqsTable";
import Button from "../../ui/Button";
import { useState } from "react";
import CreateMcqsForm from "./CreateMcqsForm";

function ExamQuestions() {
  const { examName } = useParams();
  const { isLoading, mcqs, error } = useMcqs(examName);
  const [showForm, setShowForm] = useState(false);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Questions for {examName}</h2>
        <Button onClick={() => setShowForm((show) => !show)}>
          {showForm ? "Close Form" : "Add Question"}
        </Button>
      </div>

      {showForm && <CreateMcqsForm examName={examName} setShowForm={setShowForm} />}

      {mcqs && mcqs.length > 0 ? (
        <McqsTable mcqs={mcqs} />
      ) : (
        <p>No questions found for this exam.</p>
      )}
    </div>
  );
}

export default ExamQuestions;
