import test from "@playwright/test"

test.skip('title test',async({ })=>{
console.log("title test1");
})
// test.only('url test',async({ })=>{
// console.log("title test2");
// })
test('payment test',async({ })=>{
    test.fixme() ; //known issue,will be fixed later
console.log("title test3");
})
test('search test',async({ })=>{
    test.fail() //test expected to fail (known issue)
console.log("title test4");
})
test.fail('cart test',async({ })=>{
console.log("title test5");
})

//parallel mode
//AAA
//isolation mode
//no dependency 
//independent 

//CRUD: 
//test case 1:
//create a user, id=123
//get the user, id=123
//delete the ueser, id=123
//get the user, id=123

//test case 2:
//create a user, id=123
//get the user, id=123
//update the ueser, id=123
//get the user, id=123
