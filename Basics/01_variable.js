const accountId = 123456789
let accountName = "John Doe"
let accountEmail = "johndoe@example.com"
accountCity = "New York"// allowed but not recommended to use without var, let or const

let accountstate;

//accountId = 2//cannot reassign a constant variable

accountName = "Jane Doe"
accountEmail = "janedoe@example.com"
accountCity = "Los Angeles"

/*
Prefer not to use var, use let and const instead
because of issue in block scope and functional scope.
*/

console.log(accountId);

console.table([accountId, accountName, accountEmail, accountCity,accountstate])