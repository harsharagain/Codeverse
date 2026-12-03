"use strict";
// CLASSES
// A class is a blueprint used to create objects.
// It groups related properties (data) and methods (functions) together.
class Coder {
    constructor(
    // public: accessible both inside and outside the class.
    // readonly: can be assigned during initialization, but cannot be reassigned later.
    name, 
    // public is the default access modifier if none is specified.
    music, 
    // private: accessible only inside this class.
    age, 
    // protected: accessible inside this class and its subclasses.
    // Default value is used when no value is passed to the constructor.
    lang = "TypeScript") {
        this.name = name;
        this.music = music;
        this.age = age;
        this.lang = lang;
        // These properties are automatically created and initialized
        // because access modifiers are used in the constructor.
        // So, writing this.name = name, etc., is unnecessary.
    }
    // public method: can be called from outside the class.
    getAge() {
        // Private properties can still be accessed inside their own class.
        return `Hello, I'm ${this.age}`;
    }
}
// Creating an object (instance) of the Coder class.
// The arguments are passed to the constructor in the same order.
const Dave = new Coder("Dave", "Rock", 33);
console.log(Dave.getAge());
// Public properties can be accessed from outside the class.
console.log(Dave.name);
console.log(Dave.music);
// Private and protected properties cannot be accessed directly outside.
// console.log(Dave.age);  // Error: private property
// console.log(Dave.lang); // Error: protected property
// readonly prevents reassignment after initialization.
// Dave.name = "John"; // Error
// INHERITANCE
// Inheritance allows one class to reuse the properties and methods
// of another class instead of writing everything again.
// Coder is the parent (base) class.
// WebDev is the child (derived) class.
class WebDev extends Coder {
    constructor(
    // New property belonging specifically to WebDev.
    computer, 
    // These parameters are passed to the parent constructor.
    name, music, age) {
        // super() calls the constructor of the parent class (Coder).
        // It must be called before using 'this' inside a derived constructor.
        // The parent constructor initializes name, music, age and lang.
        super(name, music, age);
        this.computer = computer;
    }
    getLang() {
        // protected properties can be accessed inside subclasses.
        // This works even though lang cannot be accessed through an object.
        return `I write ${this.lang}`;
    }
}
const Sara = new WebDev("Mac", "Sara", "Lofi", 25);
console.log(Sara.getLang()); // I write TypeScript
// Private properties are not accessible in subclasses.
// console.log(Sara.age); // Error
// Protected properties are accessible inside WebDev,
// but not directly through an instance outside the class.
// console.log(Sara.lang); // Error
// Public properties inherited from Coder are accessible.
console.log(Sara.name);
console.log(Sara.computer);
// implements tells TypeScript that Guitarist must follow Musician.
// If a required property or method is missing, TypeScript shows an error.
class Guitarist {
    constructor(name, instrument) {
        // Initialize the properties using constructor arguments.
        this.name = name;
        this.instrument = instrument;
    }
    // Implements the play() method defined in the interface.
    play(action) {
        return `${this.name} ${action} the ${this.instrument}`;
    }
}
const Page = new Guitarist("Jimmy", "guitar");
console.log(Page.play("strums")); // Jimmy strums the guitar
// STATIC MEMBERS
// Normally, properties and methods belong to individual objects.
// Static members belong directly to the class itself.
// We access them using the class name instead of an object name.
class Peeps {
    constructor(name) {
        this.name = name;
        // Every time a new Peeps object is created,
        // the shared count increases by 1.
        // ++Peeps.count increments first and then returns the new value.
        this.id = ++Peeps.count;
    }
    // Static method: can be called directly using the class name.
    static getCount() {
        return Peeps.count;
    }
}
// Shared property: all instances use the same count.
// It is not separately created for every object.
Peeps.count = 0;
// Each new object increments the shared static count.
const John = new Peeps("John"); // id = 1
const Steve = new Peeps("Steve"); // id = 2
const Amy = new Peeps("Amy"); // id = 3
// Static members are accessed using the class name.
console.log(Peeps.count); // 3
console.log(Peeps.getCount()); // 3
// Each object has its own id.
console.log(Steve.id); // 2
console.log(Amy.id); // 3
// An instance cannot access static properties directly.
// console.log(Steve.count); // Error
// GETTERS AND SETTERS
// Getters and setters allow us to control how a property is accessed or updated.
// They look like normal properties when used, but execute methods internally.
class Bands {
    constructor() {
        // Initialize dataState as an empty array of strings.
        this.dataState = [];
    }
    // GETTER
    // Runs when we READ MyBands.data.
    // It returns the current value of dataState.
    // We use it like a property, not like a method.
    get data() {
        return this.dataState;
    }
    // SETTER
    // Runs when we ASSIGN a value to MyBands.data.
    // It allows us to validate the incoming value before storing it.
    set data(value) {
        // Array.isArray() checks whether the value is an array.
        // every() checks whether ALL elements satisfy the condition.
        // typeof el === "string" ensures every element is a string.
        if (Array.isArray(value) &&
            value.every(el => typeof el === "string")) {
            // Validation passed, so update the private property.
            this.dataState = value;
        }
        else {
            // Throw an error if the validation fails.
            throw new Error("Param is not an array of strings");
        }
    }
}
const MyBands = new Bands();
// Calls the setter and stores the array after validation.
MyBands.data = ["Neil Young", "Led Zep"];
// Calls the getter and retrieves the stored array.
console.log(MyBands.data);
// Spread operator (...) copies the existing elements into a new array.
// Then "Top" is added at the end.
// The setter validates and stores the updated array.
MyBands.data = [...MyBands.data, "Top"];
console.log(MyBands.data);
// These assignments cause TypeScript errors because the setter expects string[].
// MyBands.data = "Sam";
// MyBands.data = ["Neil Young", 5150];
