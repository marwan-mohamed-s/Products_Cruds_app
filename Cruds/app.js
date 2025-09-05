//call variable
let title = document.getElementById('title')
let category = document.getElementById('category')
let price = document.getElementById('price')
let ads = document.getElementById('ads')
let discount = document.getElementById('discount')
let taxes = document.getElementById('taxes')
let total = document.getElementById('total')
let count = document.getElementById('count')
let create = document.getElementById('create')
let tbody = document.getElementById('tbody')
let mood = 'create'
let temp;//=>  ده عشان انقل المتغير بتاع الكاونت من ابديت للكرييييت وباتالي اعرف اعدل ع اي منتج

//-------------------------------------------calcolate total price
let Get_Total = () => {
    if (price.value != '') {
        let sum = (+price.value + +ads.value + +taxes.value) - +discount.value
        total.innerHTML = sum;
        total.style.backgroundColor = '#040'
    } else {
        total.innerHTML = ''
        total.style.backgroundColor = 'red'
    }
}

//-------------------------------------------create new product
let data;
if (localStorage.product != null) {
    data = JSON.parse(localStorage.product)
} else {
    data = []
}
create.onclick = () => {
    let newdata = {
        title: title.value.toLowerCase(),
        category: category.value.toLowerCase(),
        price: price.value,
        ads: ads.value ? ads.value : "0",
        discount: discount.value ? discount.value : "0",
        taxes: taxes.value ? taxes.value : "0",
        count: count.value ? count.value : "1",
        total: total.innerHTML ? total.innerHTML : "0"
    };
    if (newdata.count <= 200 && price.value != '' && category.value != '') {
        if (mood == 'create') {
            if (newdata.count > 1) {
                for (i = 0; i < newdata.count; i++) {
                    data.push(newdata)
                }
            } else {
                data.push(newdata)
            }
        } else {
            data[temp] = newdata;
            mood = 'create'
            create.innerHTML = 'create'
            count.style.display = 'block'
        }
        clear_data()
    }


    localStorage.setItem("product", JSON.stringify(data))
    console.log(data)

    show_data()
    Get_Total()
}


//-------------------------------------clear data

let clear_data = () => {
    title.value = '';
    category.value = '';
    price.value = '';
    ads.value = '';
    discount.value = '';
    taxes.value = '';
    count.value = '';
    total.innerHTML = '';
}

//-------------------------------------show data

let show_data = () => {
    Get_Total()
    let table = '';
    if (data.length === 0) {
        tbody.innerHTML = '<tr><td style="background-color: brown;" colspan="10">No products found</td></tr>';
    }
    else {
        for (i = 0; i < data.length; i++) {
            table +=
                `<tr>
                <td>${i + 1}</td>
                <td>${data[i].title}</td>
                <td>${data[i].category}</td>
                <td>${data[i].price}</td>
                <td>${data[i].ads}</td>
                <td>${data[i].discount}</td>
                <td>${data[i].taxes}</td>
                <td>${data[i].total}</td>
                <td><button onclick="update_data(${i})" id="update">update</button></td>
                <td><button  onclick="delete_product(${i})" id="delete">delete</button></td>
                <tr>
                `
        }
        tbody.innerHTML = table;
        Get_Total()

    }

    let clear_all = document.getElementById('clear_all')
    if (data.length > 0) {
        clear_all.innerHTML = `
        <button id="btn_clear_all" onclick="delete_all()" >Clear all (${data.length} products)</button>
        `
    } else {
        clear_all.innerHTML = ''
    }
}
show_data()//نظهر الداتا بشكل دائو بدال ما نعمل ريفريش كل مره 

//----------------------------------------delete one product or all

let delete_product = (i) => {
    data.splice(i, 1)
    localStorage.product = JSON.stringify(data)
    show_data()
}

let delete_all = () => {
    localStorage.clear();
    data.splice(0);
    show_data()
}
//---------------------------------------update product
let update_data = (i) => {
    title.value = data[i].title
    price.value = data[i].price
    ads.value = data[i].ads
    taxes.value = data[i].taxes
    discount.value = data[i].discount
    category.value = data[i].category
    count.style.display = 'none'
    Get_Total();
    scroll({
        top: 0
    })
    create.innerHTML = 'update'
    mood = 'update'
    temp = i;
}


//--------------------------------search by title or category

let search = document.getElementById('search')
let search_mood = 'category'
let get_search_mood = (id) => {
    if (id == 'title') {
        search_mood = 'title'
        // search.placeholder = 'search By Category' ده بدال ما نكرر السطر بتاعنا ده مرتين
        show_data()
    } else {
        search_mood = 'category'
        // search.placeholder = 'search By Title'  ده بدال ما نكرر السطر بتاعنا ده مرتين
        show_data()
    }
    search.placeholder = `search by ${search_mood}`//خليناهم في سطر واحد
    search.focus()
    search.value = ''
}

let search_data = (value) => {
    let table = '';
    if (search_mood == 'category') {
        for (let i = 0; i < data.length; i++) {
            if (data[i].category.includes(value.toLowerCase())) {
                table += `
                    <tr>
                        <td>${i + 1}</td>
                        <td>${data[i].title}</td>
                        <td>${data[i].category}</td>
                        <td>${data[i].price}</td>
                        <td>${data[i].ads}</td>
                        <td>${data[i].discount}</td>
                        <td>${data[i].taxes}</td>
                        <td>${data[i].total}</td>
                        <td><button onclick="update_data(${i})" id="update">update</button></td>
                        <td><button onclick="delete_product(${i})" id="delete">delete</button></td>
                    </tr>
                `;
            }
        }
    }
    if (search_mood == 'title') {
        for (let i = 0; i < data.length; i++) {
            if (data[i].title.includes(value.toLowerCase())) {
                table += `
                    <tr>
                        <td>${i + 1}</td>
                        <td>${data[i].title}</td>
                        <td>${data[i].category}</td>
                        <td>${data[i].price}</td>
                        <td>${data[i].ads}</td>
                        <td>${data[i].discount}</td>
                        <td>${data[i].taxes}</td>
                        <td>${data[i].total}</td>
                        <td><button onclick="update_data(${i})" id="update">update</button></td>
                        <td><button onclick="delete_product(${i})" id="delete">delete</button></td>
                    </tr>
                `;
            }
        }
    }
    tbody.innerHTML = table;
};

