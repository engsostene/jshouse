//Create five div elements 
/*
var = div ,
   container = document.getElementById('container')

for (var i=0; i<5; i++){
    div = document.createElement('div')
    div.onClick = function(){
        alert('This is box #')
    }
    container.appendChild(div)
}
*/

//template string , this is by using js dollar sign to access values
let firstName = prompt("Enter your first name: ")
let secondName = prompt("Enter your middle name: ")
let lastName = prompt("Enter your last name: ")
console.log('${firstName}, ${secondName}, ${lastName}')

//different between traditional functions and arrow functions 
var lordfiy = function(firstName){
    return '${firstName} of Cantebury'
}

//var shoppify = function(firstName) => '${firstName} of Cantebury'