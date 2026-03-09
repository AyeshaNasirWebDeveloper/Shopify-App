import { json } from "@remix-run/node";

export async function loader() {
  const products = [
    { id: 1, title: "Product One" },
    { id: 2, title: "Product Two" }
  ];

  return json(products);
}