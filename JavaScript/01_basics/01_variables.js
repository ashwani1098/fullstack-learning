const accountId = 144553
let accountEmail = "ashwani@google.com"
var accountPassword = "12345"
accountCity = "Ghaziabad"
let accountState;

// accountId = 2 // not allowed
accountEmail = "hello@gmail.com"
accountPassword = "4343"
accountCity = "Lucknow"

console.log(accountId);
console.table([accountId, accountEmail, accountPassword, accountCity, accountState])

/*
Prfer not to use var 
var - block and functional scope issue
let - issue solved
*/

