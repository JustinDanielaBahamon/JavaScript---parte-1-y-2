document.addEventListener("DOMContentLoaded", () => {

class Product {

    constructor(name, price, quantity = 1){
        this.name = name
        this.price = price
        this.quantity = quantity
    }

    getTotal(){
      return this.price * this.quantity
    }

}



class Cart {

    constructor(){
        this.products = JSON.parse(localStorage.getItem("cart")) || []
    }

    save(){
        localStorage.setItem("cart", JSON.stringify(this.products))
    }

    addProduct(name, price){
    const existing = this.products.find(p => p.name === name)

    if(existing){
      existing.quantity += 1
    }else{
        const product = new Product(name, price, 1)
        this.products.push(product)
    }

    this.save()

    }

    removeProduct(name){
        this.products = this.products.filter(p => p.name !== name)
        this.save()
    }

    updateQuantity(name, quantity){
        const product = this.products.find(p => p.name === name)
        if(product){
            product.quantity = quantity
        }

        this.save()

    }

    clear(){

        this.products = []

        localStorage.removeItem("cart")

    }

    getTotal(){

        let total = 0

        this.products.forEach(p=>{
        total += p.price * p.quantity
        })

        return total

    }

}



class CartUI {

    constructor(cart){

        this.cart = cart
        this.cartTable = document.querySelector("#cartTable tbody")
        this.totalElement = document.getElementById("totalGeneral")
        this.clearButton = document.getElementById("clearCart")
        this.addButtons = document.querySelectorAll(".btn-add-to-cart")

        this.events()

        this.display()

    }

    events(){

        this.addButtons.forEach(button => {

            button.addEventListener("click", () => {

                const name = button.dataset.nombre
                const price = Number(button.dataset.price)

                this.cart.addProduct(name, price)

                this.display()

            })

        })


        this.clearButton.addEventListener("click", ()=>{
        this.cart.clear()
        this.display()

        })

    }


display(){

    this.cartTable.innerHTML = ""

    let products = this.cart.products


    products.forEach(product => {

        const row = document.createElement("tr")

        row.innerHTML = `
        <td>${product.name}</td>

        <td>
        <input type="number"
        class="change-quantity"
        data-name="${product.name}"
        value="${product.quantity}"
        min="1">
        </td>

        <td>$${product.price.toLocaleString()}</td>

        <td>$${product.getTotal().toLocaleString()}</td>

        <td>
        <button class="remove-item" data-name="${product.name}">
        Eliminar
        </button>
        </td>
        `

        this.cartTable.appendChild(row)

    })


    if(products.length === 0){

      const row = document.createElement("tr")

        row.innerHTML =
        '<td colspan="5">No hay productos en el carrito</td>'

        this.cartTable.appendChild(row)

    }


    this.totalElement.textContent =
    "Total: $" + this.cart.getTotal().toLocaleString()


    this.removeEvents()

    this.quantityEvents()

}


removeEvents(){

    const removeButtons = document.querySelectorAll(".remove-item")

    removeButtons.forEach(button=>{

        button.addEventListener("click", ()=>{

            const name = button.dataset.name

            this.cart.removeProduct(name)

            this.display()

        })

    })

}


quantityEvents(){

    const inputs = document.querySelectorAll(".change-quantity")

        inputs.forEach(input=>{

            input.addEventListener("change", ()=>{

                const name = input.dataset.name
                const quantity = Number(input.value)

                this.cart.updateQuantity(name, quantity)

                this.display()

            })

        })

}}



const cart = new Cart()

new CartUI(cart)

})