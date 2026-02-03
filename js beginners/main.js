// console.log('Hello World');

// let age=62;
// age=78;
// console.log(age);

// const name='dhruv';
// console.log(typeof name);

// ARRAYS-variables that hold multiple values
// const fruits=['apple','mango','banana','pears'];
// fruits[4]='orange';
// fruits.push('guava');
// fruits.unshift('grapes');
// console.log(fruits);


// const name='deepu';
// const age=23;
//     // Concatenation
// console.log('My name is '+ name + ' and i am ' + age);
//     //   Template String
// console.log(`My name is ${name} and I am ${age}`);

// CLASS
class Person{
    constructor(firstName,lastName,dob){
        this.firstName=firstName;
        this.lastName=lastName;
        this.dob=new Date(dob);
    }

    getBirthYear(){
        return this.dob.getFullYear();
    }

    getFullName(){
        return `${this.firstName} ${this.lastName}`;
    }
}

// Instantiate Object
const person1=new Person('Charu','Sharma','1999-7-6');
const person2=new Person('Dhruvv','Jain','2000-2-20');

console.log(person2.getFullName());
console.log(person2.getBirthYear());
console.log(person1);