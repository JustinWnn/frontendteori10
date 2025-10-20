"use client";
import { useParams } from "next/navigation";

export default function TodoDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Task Detail</h1>
      <p>Task ID: {id}</p>
    </main>
  );
}