/*ch 6 to 11*/
console.log('Result:')
var a=10
console.log('The value of a is:',a)
console.log('........................')
console.log('The value of ++a is:',++a,"\n Now the value of a is:11")
console.log('The value of a++ is:',a++,"\n Now the value of a is:12")
console.log('The value of --a is:',--a,"\n Now the value of a is:11")
console.log('The value of a-- is:',a--,"\n Now the value of a is:10")
var a = 2
var b = 1
var result = --a - --b + ++b + b--
console.log("a is:",a)
console.log("b is:",b)
console.log("result is:", result)
var userName = prompt("Enter your name:")
alert("Hello, ",userName,"! Welcome")
var num=prompt('Enter a number for muktiplication table')
if(num===''||num===0)
{
    num=5
}
else{
    num=Number(num)
}
for(var f=1; f<=10; f++)
{
    console.log(num,'x',f,'=',(num*f),)
}
var sub1 = prompt("Enter first subject name:")
var sub2 = prompt("Enter second subject name:")
var sub3 = prompt("Enter third subject name:")
var totalMarks = 100
var marks1 = prompt("Enter obtained marks for " + sub1 + ":")
var marks2 = prompt("Enter obtained marks for " + sub2 + ":")
var marks3 = prompt("Enter obtained marks for " + sub3 + ":")
var per1 = (marks1 / totalMarks * 100)
var per2 = (marks2 / totalMarks * 100)
var per3 = (marks3 / totalMarks * 100)
var Total = (totalMarks * 3)
var totalObtained = (marks1 + marks2 + marks3)
var totalPercentage = (totalObtained / Total * 100)
console.log("Subject | Total Marks | Obtained Marks | Percentage")
console.log(sub1 + " | " + totalMarks + " | " + marks1 + " | " + per1 + "%")
console.log(sub2 + " | " + totalMarks + " | " + marks2 + " | " + per2 + "%")
console.log(sub3 + " | " + totalMarks + " | " + marks3 + " | " + per3 + "%")
console.log("Total | " + Total + " | " + totalObtained + " | " + totalPercentage + "%")
city=prompt('Enter your city name')
if(city==='Karachi')
{
    console.log('Welcome to city of lights')
}
gender=prompt('Your gender?')
if(gender==='Male')
{
    alert('Good Morning Sir.')
}
else if(gender==='Female')
{
    alert('Good Morning Miss.')
}
fuel=prompt('Enter the remaining fuel in your car in litres')
if(fuel < 0.25)
{
    alert('Please refill the fuel in your car')
}
else(fuel > 0.25)
{
    alert('The fuel in your car is enough')
}
var num=5;
guess=Number(prompt('Guess the secret number ranging from 1 to 10'))
if(guess===num)
{
    alert('Bingo! Correct answer')
}
else if(guess===num+1||guess===num-1)
{
    alert('Close enough to the correct answer')
}
num=prompt('Enter any number')
if(num % 3==0)
    console.log('Entered number is divisible by 3')
else{
    console.log('Entered number is not divisible by 3')
}
var user=Number(prompt('Enter a number'))
if(user%2==0){
    console.log('Even number')
}
else{
    console.log('Odd number')
}
var temperature=prompt('Enter the temperature outside')
if(temperature > 40)
{ 
    console.log('It is too hot outside.')
}
if(temperature > 30)
{ 
    console.log('The Weather today is normal')
}if(temperature > 20)
{ 
    console.log('Today’s Weather is cool.')
}if(temperature > 10)
{ 
    console.log('OMG! Today’s weather is so Cool.')
}
var num1 =Number(prompt("Enter first number:"));
var num2 =Number(prompt("Enter second number:"));
var operation = prompt("Enter operation (+, -, *, /, %):");
if (operation === "+")
    {result = num1 + num2
        alert("Result " + result)
} 
else if (operation === "-")
    {result = num1 - num2
        alert("Result " + result)
}
 else if (operation === "*")
    {result = num1 * num2;
        alert("Result " + result)
} 
else if (operation === "/") 
    if (num2 == 0){
        result = num1 / num2
        alert("Result " + result)
    }
     else {
        alert("Error: Cannot divide by zero.")
    }
 else if (operation === "%") 
    if (num2 == 0) {
        result = num1 % num2
        alert("Result: " + result)
    }
     else {
        alert("Error: Cannot divide by zero.")
    }
else {
    alert("Invalid operation entered.")
}
var sub1 = Number(prompt("Enter marks for Subject 1:"))
var sub2 = Number(prompt("Enter marks for Subject 2:"))
var sub3 = Number(prompt("Enter marks for Subject 3:"))
var totalMarks = Number(prompt("Enter total marks:"))
var obtainedMarks = sub1 + sub2 + sub3
var percentage = (obtainedMarks / totalMarks* 100)
if (percentage >= 80) {
    grade = "A-one"
    remarks = "Excellent"
} else if (percentage >= 70) {
    grade = "A"
    remarks = "Good"
} else if (percentage >= 60) {
    grade = "B"
    remarks = "You need to improve"
} else {
    grade = "Fail"
    remarks = "Sorry"
}
console.log("Marks Sheet")
console.log("Total marks : " + totalMarks)
console.log("Marks obtained : " + obtainedMarks)
console.log("Percentage : " + percentage + "%")
console.log("Grade : " + grade)
console.log("Remarks : " + remarks)

