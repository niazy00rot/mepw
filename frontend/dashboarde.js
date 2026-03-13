const buttons = document.querySelectorAll(".btn")

const balance = document.querySelector(".balance")
const send = document.querySelector(".send")
const receive = document.querySelector(".Receiv")
const history = document.querySelector(".history")

function hideAll(){
    balance.style.display = "none"
    send.style.display = "none"
    receive.style.display = "none"
    history.style.display = "none"
}

hideAll()
balance.style.display = "block"


buttons[0].onclick = async function(){
    hideAll()
    balance.style.display = "block"
    const x = await get_user_balance()
    console.log(x)
    render_balance(x)
}

buttons[1].onclick = function(){
    hideAll()
    send.style.display = "block"
}

buttons[2].onclick = function(){
    hideAll()
    receive.style.display = "block"
}

buttons[3].onclick = function(){
    hideAll()
    history.style.display = "block"
}

function render_balance(balance){
    const x = document.getElementById('balance')
    x.innerHTML= `<h1 id="balanceh">${balance}<h1>`

}
async function get_user_balance() {
    const token = localStorage.getItem('token')
    try{
        const res = await fetch('/balance', {
            method: 'GET',
            headers: {
                'Content_Type':'Apolication/json',
                'Authorization': `Bearer ${token}`
            },
        })
        const data = await res.json()
        return data
    }
    catch(err){
        console.error('Error fetching data:', err)
    }
}


function render_user_info(name,username){
    const nameq = document.getElementById('name')
    const usernameq = document.getElementById('username')
    nameq.innerHTML=`${name}`
    usernameq.innerHTML=`${username}`
}
async function get_user_data(){
    const token = localStorage.getItem('token')
    try{
        const res= await fetch('/dashboarde', {
            method: 'GET',
            headers:{
                'Content-Type': 'Application/json',
                'Authorization': `Bearer ${token}`
            },
        })
        const data = await res.json()
        return data
    }
    catch(err){
        console.error('Error fetching data:', err)
    }
}

document.addEventListener('DOMContentLoaded', ()=>{
    (async()=>{
    const data = await get_user_data()
    render_user_info(data[0].name, data[0].username)
   })()
})
