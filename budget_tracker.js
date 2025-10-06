const prompt =  require('prompt-sync')({ sigint: true });


//variables
let expenses = [];
let quit = false

function addExpense(amount, category){
    let obj = {};
    obj.amount1 = amount;
    obj.category1 = category;
    expenses.push(obj);
}
function calculateTotal(){
    let total = 0;
    for(let a in expenses){
        total += expenses[a].amount1;
    }
    return total;
}
function checkBudget(){
    let newTotal = calculateTotal();
    if(newTotal > budget){
        console.log("Budget exceeded");
    }
    else if(newTotal < budget){
        console.log("Under budget");
    }
    else{
        console.log("on Budget");
    }
    
    }
function removeExpense(category){
    let index = expenses.indexOf(category);
    expenses.splice(index-1,index);
}

while(!quit){
    while(true){
        budget = prompt("Budget: ");
        const num = Number(budget);

        if(Number.NaN(num)){
            console.log(`You entered ${num}`);
            break;
        }else{
            console.log("Not valid try again!")
        }
    }
    console.log("(1)- add Expense");
    console.log("(2)- Calculate total");
    console.log("(3)- check budget");
    console.log("(4)- remove expense");
    let choice = prompt("Number: ");
    if(choice === 1){
        let choiceA = prompt("Amount: ");
        let choiceB = prompt("Category: ");
        addExpense(amount, category);
    }
    else if(choice === 2){
        calculateTotal();
    }
    else if(choice === 3){
        checkBudget();
    }
    if(choice === 4){
        let choiceC = prompt("Category: ");
        removeExpense(choiceC);
    }
    else{
        console.log("wrong number")
    }
}