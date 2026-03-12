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

        li.addEventListener("click", () => {
            renderOrders(user.userId, user.userName)
        })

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

let renderOrders = (userId, userName) => {

    ordersList.innerHTML = null
    clientId.textContent = userId
    customerName.textContent = userName

    for (const order of orders) {
        if (!(order.userId == userId)) continue
        let food = foods.find(el => el.foodId == order.foodId)
        let [li, img, div, span1, span2] = createElement("li", "img", "div", "span", "span")
        li.classList.add("order-item")
        span1.classList.add("order-name")
        span2.classList.add("order-count")

        span1.textContent = food.foodName
        span2.textContent = order.count

        img.setAttribute("src", food.foodImg)

        div.append(span1, span2)
        li.append(img, div)
        ordersList.append(li)
    }
}


renderUsers()
renderFoods()
