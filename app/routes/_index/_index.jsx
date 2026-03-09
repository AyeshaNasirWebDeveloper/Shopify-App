import { useLoaderData } from "@remix-run/react";

export default function Index() {
  const data = useLoaderData();

  return (
    <div>
      <h1>Products</h1>
      {data.map((p) => (
        <p key={p.id}>{p.title}</p>
      ))}
    </div>
  );
}