import books from './books.js'
import promptSync from 'prompt-sync'

const prompt = promptSync()

function addBook(){
    let title = prompt("Enter title: ")
    let author = prompt("Enter author: ")
    let year = parseInt(prompt("Enter year: "))
    let isAvailable = prompt("Enter Availability(true/false): ") === 'true'
    let object ={ title, author, year, isAvailable }
    books.push(object)
}
function listsBooks(){
    for(let book of books){
        if(book.isAvailable){
            console.log(book)
        }
    }
    // console.log(books)
}
function Borrow(){
    let title1 = prompt("Enter title: ")
    for(let book of books){
        if(book.title === title1){
            if(book.isAvailable){
                book.isAvailable = false
                console.log(`You borrowed ${book.title}`)
            }
            else{
                console.log(`Sorry ${book.title} is unavailable`)
            }
        }
    }
}
function ReturnBook(){
    let title1 = prompt("Enter title: ")
    for(let book of books){
        if(book.title === title1){
            book.isAvailable = true
        }
    }
}
function ListBooksAuthor(){
    let author1 = prompt("Enter author: ")
    for(let book of books){
        if(book.author === author1){
            console.log(`${book.title}`)
        }
    }    
}
function Booksyear(){
    let year = parseInt(prompt("year: "))
    for(let book of books){
        if(book.year < year){
            console.log(`${book.title} is published before the year ${year}`)
        }
    }   
}
function RemoveBook(){
    let title1 = prompt("Enter title: ")
    for(let book of books){
        if(book.title === title1){
            let index = books.indexOf(book)
            books.splice(1,index)
            console.log(`${book.title} was removed`)
        }
    }
}

let run = 1;

while(run === 1){
    console.log("press 1 to Exit program")
    console.log("press 2 to Add new book")
    console.log("press 3 to Borrow a book")

    console.log("press 4 to Return a book")
    console.log("press 5 to List books by authors")
    console.log("press 6 to Find books before a year")
    console.log("press 7 to remove a book")
    console.log("press 8 to List available books")

    let input = parseInt(prompt("Enter a Number: "))
    while(isNaN(Number(input))){
        console.log("not valid, Try again")
        input = parseInt(prompt("Enter a Number: "))
    }
    if(input === 1){
        console.log("goodye!")
        run = 0
    }
    else if(input === 2){
        addBook()
    }
    else if(input === 3){
        Borrow()
    }
    else if(input === 4){
        ReturnBook()
    }
    else if(input === 5){
        ListBooksAuthor()
    }
    else if(input === 6){
        Booksyear()
    }
    else if(input === 7){
        RemoveBook()
    }
    else if(input === 8){
        listsBooks()
    }
}