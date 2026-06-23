var plusBtn = document.querySelectorAll('.fa-plus-circle')
var minusBtn = document.querySelectorAll('.fa-minus-circle')
var trashBtn = document.querySelectorAll('.fa-trash-alt')
var heartBtn = document.querySelectorAll('.fa-heart')


// TOTAL PRICE
function updateTotal() {
    let prices = document.querySelectorAll('.unit-price')
    let quantities = document.querySelectorAll('.quantity')
    let total = 0

    for (let i = 0; i < prices.length; i++) {
 let price = parseFloat(prices[i].innerText.replace(/[^0-9.]/g, ""))
        let qty = parseInt(quantities[i].innerText)

        if (!isNaN(price) && !isNaN(qty)) {
            total += price * qty
        }
    }

       
    document.querySelector('.total').innerText = total.toFixed(2)
}

// PLUS BUTTON
for (let i = 0; i < plusBtn.length; i++) {
    plusBtn[i].addEventListener('click', function () {
        let quantity = this.nextElementSibling
        quantity.innerText = parseInt(quantity.innerText) + 1
        updateTotal()
    })
}

// MINUS BUTTON
for (let i = 0; i < minusBtn.length; i++) {
    minusBtn[i].addEventListener('click', function () {
        let quantity = this.previousElementSibling

        if (parseInt(quantity.innerText) > 0) {
            quantity.innerText = parseInt(quantity.innerText) - 1
        }

        updateTotal()
    })
}

// DELETE BUTTON
for (let i = 0; i < trashBtn.length; i++) {
    trashBtn[i].addEventListener('click', function () {
        this.closest('.card').remove()
        updateTotal()
    })
}

// LIKE BUTTON 
for (let i = 0; i < heartBtn.length; i++) {
    heartBtn[i].addEventListener('click', function () {
        console.log("a")
        heartBtn[i].classList.toggle('liked')
    })
}

// INITIAL TOTAL
updateTotal()