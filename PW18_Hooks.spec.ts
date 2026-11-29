import test from "@playwright/test";

// HOOKS
//Run once BEFORE ALL tests execute
test.beforeAll(async()=>{
    console.log("BEFORE ALL CONNECT TO DB");
}) 
//Run once BEFORE each tests execute 
test.beforeEach(async()=>{
    console.log("BEFORE *EACH* LOGIN TO APPLICATION !");
})
//Run once AFTER ALL tests execute
test.afterAll(async()=>{
    console.log("AFTER ALL DISCONNECT FROM  DB");
})
//Run once AFTER each tests execute 
test.afterEach(()=>{
    console.log("AFTER *EACH* LOGOUT FROM APPLICATION :)");
})

test('title test',async({ })=>{
console.log("title test1");
})
test('url test',async({ })=>{
console.log("title test2");
})
test('payment test',async({ })=>{
console.log("title test3");
})
test('search test',async({ })=>{
console.log("title test4");
})
test('cart test',async({ })=>{
console.log("title test5");
})