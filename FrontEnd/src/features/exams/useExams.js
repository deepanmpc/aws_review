import { useQuery } from "@tanstack/react-query";
import { getAllExams } from "../../services/apiExams";

export function useExams() {
  const {
    isLoading,
    data: exams,
    error,
  } = useQuery({
    queryKey: ["exams"],
    queryFn: getAllExams,
  });

  return { isLoading, error, exams };
}
