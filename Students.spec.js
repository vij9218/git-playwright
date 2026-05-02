const students = [
    { name: 'Alice', age: 20 },
    { name: 'Bob', age: 22 },
    { name: 'Charlie', age: 19 }
];
const myStudents = [
	{name: 'Vijay', score:36},
	{name: 'Vimala',score:40},
	{name: 'Dabeeth', score:46},
	{name: 'Harika',score:34},
 ]

myStudents.sort((a, b) => b.score - a.score);
 console.log(myStudents);