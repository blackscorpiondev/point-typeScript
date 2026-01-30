// Étape 1 : Interface Vehicule
interface Vehicule {
  make: string; // Marque du véhicule
  model: string; // Modèle du véhicule
  year: number;  // Année de fabrication du véhicule
  start(): void; // Méthode pour démarrer le véhicule
}

// Étape 2 : Classe Car qui implémente Vehicule
class Car implements Vehicule {
  // Constructeur qui initialise les propriétés
  constructor(
    public make: string,
    public model: string,
    public year: number
  ) {}

  // Méthode start obligatoire (définie par l'interface)
  start(): void {
    console.log("Car engine started");
  }
}
// Étape 3 : Création d'une instance de MyCar 
var MyCar: Car = new Car("Toyota", "Corolla", 2022);
// Étape 4 : Appel de la méthode start
MyCar.start(); // Affiche "Car engine started"
