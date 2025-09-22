import { useQuery } from "@tanstack/react-query";

const getAllSubjectsApi = async () => {
  const res = await fetch("http://localhost:8080/api/subjects");
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
};

export function useSubjects() {
  const {
    isLoading,
    data: subjects,
    error,
  } = useQuery({
    queryKey: ["subjects"],
    queryFn: getAllSubjectsApi,
  });

  return { isLoading, error, subjects };
}
