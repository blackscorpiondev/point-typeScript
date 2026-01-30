// Étape 2 : Classe Car qui implémente Vehicule
var Car = /** @class */ (function () {
    // Constructeur qui initialise les propriétés
    class Car {
        constructor(make, model, year) {
            this.make = make;
            this.model = model;
            this.year = year;
        }
        // Méthode start obligatoire (définie par l'interface)
        start() {
            console.log("Car engine started");
        }
    }
    return Car;
}());
// Étape 3 : Création d'une instance de Car 
var Car = new Car("Toyota", "Corolla", 2022);
// Étape 4 : Appel de la méthode start
Car.start(); // Affiche "Car engine started"
