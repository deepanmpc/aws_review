import { useQuery } from "@tanstack/react-query";
import StudentMcqDisplay from "../features/questions/StudentMcqDisplay";
import axios from "axios";

const fetchAllMcqs = async () => {
  const response = await axios.get("http://localhost:8080/api/student/mcqs");
  return response.data;
};

function StudentMcqPage() {
  const { data: mcqs, isLoading, isError } = useQuery({
    queryKey: ["allMcqs"],
    queryFn: fetchAllMcqs,
  });

  if (isLoading) return <p>Loading MCQs...</p>;
  if (isError) return <p>Error loading MCQs.</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">All MCQs</h1>
      {mcqs && mcqs.length > 0 ? (
        <StudentMcqDisplay mcqs={mcqs} />
      ) : (
        <p>No MCQs available.</p>
      )}
    </div>
  );
}

export default StudentMcqPage;
