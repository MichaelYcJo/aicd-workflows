// The products the landing names, in the order it names them: each one's
// name as written and its repository. Both languages read this list, so a
// link is stated once. Each product's line of copy stands in `ui.ts`, in
// each language. A product the specification adds reaches the landing only
// when a person adds it here and writes its lines (`copy.md`).
export interface Product {
  name: string;
  href: string;
}

export const products = [
  { name: 'agentic', href: 'https://github.com/MichaelYcJo/AgenticSeal' },
  { name: 'Owlery', href: 'https://github.com/MichaelYcJo/owlery' },
] as const satisfies readonly Product[];

export type ProductName = (typeof products)[number]['name'];

// The product of that name.
export function productOf(name: ProductName): Product {
  return products.find((p) => p.name === name)!;
}
