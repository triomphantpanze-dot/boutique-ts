import type { Produit } from "./types.ts";

export const catalogue: Produit[] = [
  { id: 1, nom: "T-shirt coton", prix: 5000, categorie: "vetements", stock: 12 },
  { id: 2, nom: "Pantalon jean", prix: 15000, categorie: "vetements", stock: 8 },
  { id: 3, nom: "Baskets sport", prix: 25000, categorie: "chaussures", stock: 5 },
  { id: 4, nom: "Sandales cuir", prix: 12000, categorie: "chaussures", stock: 10 },
  { id: 5, nom: "Sac à dos", prix: 18000, categorie: "accessoires", stock: 7 },
  { id: 6, nom: "Lampe de salon", prix: 9000, categorie: "maison", stock: 15 },
];