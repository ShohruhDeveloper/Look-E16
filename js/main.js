let customersList = document.querySelector(".customers-list"),
    foodsSelect = document.querySelector("#foodsSelect")
    ordersList = document.querySelector(".orders-list"),
    clientId = document.querySelector("#clientId"),
    customerName = document.querySelector(".customer-name"),
    userAdd = document.querySelector("#userAdd"),
    usernameInput = document.querySelector("#usernameInput"),
    telephoneInput = document.querySelector("#telephoneInput"),
    foodsForm = document.querySelector("#foodsForm"),
    foodsCount = document.querySelector('#foodsCount');


const renderUsers = () => {
    for (const user of users) {
        const [li, span, a] = createElement("li", "span", "a")
        li.classList.add("customer-item")
        span.classList.add("customer-name"),
        a.classList.add("customer-phone")
        a.setAttribute("href", `tel:${user.contact}`)
        span.textContent = user.userName
        a.textContent = user.contact
        li.append(span, a)
        customersList.append(li)

    }
}


let renderFoods = () => {
    for (const food of foods) {
        let [option] = createElement("option")
        option.value = food.foodId
        option.textContent = food.foodName
        foodsSelect.append(option)
        
        
        
    }
}


renderUsers()
renderFoods()