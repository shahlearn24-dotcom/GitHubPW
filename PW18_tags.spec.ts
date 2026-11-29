import test from "@playwright/test";
import { title } from "node:process";

test ('title test @sanity @regression',async({ })=>{
console.log("title test");

})


test('url test @regression', async ({ }) => {
    console.log('url test');
});

test('login test @regression', async ({ }) => {
    console.log('login test');
});

test('payment test @sanity @P1', async ({ }) => {
    console.log('payment test');
});

//pw 1.45 onwards
test('playwright tags1',{tag : ['@home','@Sanity']},async ({ })=> {
console.log("new way of tagging");

})

//annotations : some extra information i want to add 
//tags : Regression | Sanity | UAT | Preprod
test('cart page test',{tag:["@cart","@Regression"],
        annotation:[{type:"issue",description :"https:jira.com/bug-4343"},
            {type:"flakky",description :"This test is getting failed 4times out of 10 times..."},]}
            ,async({ })=>{
                console.log("Cart page test with bug123");
            });

