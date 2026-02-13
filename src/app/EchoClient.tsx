// components/EchoClient.tsx
"use client";

import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { fetchEcho } from "@/queries/useSample";

export default function EchoClient() {
  const { data, isLoading }: UseQueryResult<any, unknown> = useQuery({
    queryFn: fetchEcho,
    queryKey: ["echo"],
  });

  if (isLoading) return <p>Loading...</p>;
  return <p>Echo: {data}</p>;
}
