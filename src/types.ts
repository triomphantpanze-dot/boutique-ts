export type Categorie = "vetements" | "chaussures" | "accessoires" | "maison";

export type Produit = {
  readonly id: number;
  nom: string;
  prix: number; // en francs CFA
  categorie: Categorie;
  stock: number;
  image?: string; // facultatif : adresse de l'image
};

export type LignePanier = {
  produit: Produit;
  quantite: number;
};