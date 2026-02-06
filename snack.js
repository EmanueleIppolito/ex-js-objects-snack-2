/*const hamburger = { name: "Cheese Burger", weight: 250 };
const secondBurger = hamburger;
secondBurger.name = 'Double Cheese Burger';
secondBurger.weight = 500;

console.log(hamburger.name); // ?
console.log(secondBurger.name ); // ?

Senza lanciare il codice,
riesci a prevedere cosa viene stampato in console?
Viene stampato entrambe le volte Double Cheese Burger, perché SecondBurger 
è un riferimento allo stesso oggetto in memoria. 
Quindi quando modifichiamo secondBurger, stiamo modificando lo stesso oggetto a cui 
hamburger fa riferimento.

Quanti oggetti sono stati creati in memoria durante l'esecuzione
di questo codice?

Un Solo oggetto: "Hamburger"



const hamburger = { 
	name: "Cheese Burger", 
	weight: 250,
	ingredients: ["Cheese", "Meat", "Bread", "Tomato"]
};

const secondBurger = {...hamburger};
secondBurger.ingredients[0] = "Salad";

console.log(hamburger.ingredients[0]); // ?
console.log(secondBurger.ingredients[0]); // ?

Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?

Viene stampato entrambe le volte "Salad", perché anche se abbiamo creato un nuovo oggetto con 
l'operatore spread, le proprietà dell'oggetto, come ingredients, sono ancora riferimenti agli stessi array in memoria.

Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?
Sono stati creati due oggetti.


const hamburger = { 
	name: "Cheese Burger", 
	weight: 250,
	maker: {
		name: "Anonymous Chef",
		restaurant: {
			name: "Hyur's Burgers",
			address: "Main Street, 123",
			isOpen: true,
		},
		age: 29
	}
};

const secondBurger = structuredClone(hamburger);
const thirdBurger = structuredClone(hamburger);

Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?
Sono stati creati tre oggetti.


const chef = {
	name: "Chef Hyur",
	age: 29,
	makeBurger: (num = 1) => {
		console.log(`Ecco ${num} hamburger per te!`);
	},
}

const restaurant = {
	name: "Hyur's Burgers",
	address: {
		street: 'Main Street',
		number: 123,
	},
	openingDate: new Date(2025, 3, 11),
	isOpen: false,
};

Qual è il metodo migliore per clonare l’oggetto chef, e perché?
Il metodo migliore è `structuredClone(chef)`, perché l'oggetto chef contiene una funzione,
che non può essere clonata con l'operatore spread. 
 
Qual è il metodo migliore per clonare l’oggetto restaurant, e perché?
Il metodo migliore è sempre sempre `structuredClone(restaurant)`,
perché l'oggetto restaurant contiene una data, che non può essere clonata con l'operatore spread.


const hamburger = { 
	name: "Cheese Burger", 
	weight: 250,
	maker: {
		name: "Anonymous Chef",
		restaurant: {
			name: "Hyur's Burgers",
			address: "Main Street, 123",
			isOpen: true,
		},
		age: 29
	}
};

const newRestaurant = {...hamburger.maker.restaurant};
newRestaurant.name = "Hyur's II";
newRestaurant.address = "Second Street, 12";
const secondBurger = {...hamburger};
secondBurger.maker.restaurant = newRestaurant;
secondBurger.maker.name = "Chef Hyur";

console.log(hamburger.maker.name); // ?
console.log(secondBurger.maker.name); // ?
console.log(hamburger.maker.restaurant.name); // ?
console.log(secondBurger.maker.restaurant.name); // ?
 

Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
console log 1 : Anonymous Chef
console log 2: Chef Hyur
console log 3: Hyur's II
console log 4: Hyur's II 

Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?
Sono stati creati 3 oggetti perché restaurant è stato clonato con l'operatore spread, 
mentre maker e hamburger sono stati clonati con l'operatore spread, ma contengono ancora riferimenti 
agli stessi oggetti in memoria. CORREZIONE SONO STATI CREATI 5 OGGETTI 
perché abbiamo creato un nuovo oggetto restaurant, un nuovo oggetto secondBurger, 
e un nuovo oggetto maker all'interno di secondBurger.


const chef = {
	name: "Chef Hyur",
	age: 29,
	makeBurger: (num = 1) => {
		console.log(`Ecco ${num} hamburger per te!`);
	},
	restaurant: {
		name: "Hyur's Burgers",
		welcomeClient: () => {
			console.log("Benvenuto!");
		},
		address: {
			street: 'Main Street',
			number: 123,
			showAddress: () => {
				console.log("Main Street 123");
			}
		},
		isOpen: true,
	}
}

Qual è il metodo migliore per clonare l’oggetto chef, e perché?
Il metodo migliore è structuredClone(chef) perché l'oggetto contiene funzioni e oggetti annidati.
CORREZIONE: NON È POSSIBILE CLONARE L'OGGETTO SE NON UTILIZZANDO PIÙ VOLTE LO SPREAD OPERATOR.

*/


/*
Crea una funzione che permette la copia profonda (deep copy) di un oggetto, che copia anche i suoi metodi (proprietà che contengono funzioni). 
Usa l’oggetto di Code Question 6 come test.
⚠️ Serve usare una funzione ricorsiva! (fai un po’ di ricerca). */
