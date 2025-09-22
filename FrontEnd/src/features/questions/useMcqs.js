import { useQuery } from "@tanstack/react-query";
import { getMcqsByExam } from "../../services/apiMcqs";

export function useMcqs(examName) {
  const {
    isLoading,
    data: mcqs,
    error,
  } = useQuery({
    queryKey: ["mcqs", examName],
    queryFn: () => getMcqsByExam(examName),
    enabled: !!examName, // only fetch if examName is present
  });

  return { isLoading, error, mcqs };
}
