function showRegister(){
    document.getElementById('login_form').classList.add('hidden')
    document.getElementById('register_form').classList.remove('hidden')
}
function showLogin(){
    document.getElementById('login_form').classList.remove('hidden')
    document.getElementById('register_form').classList.add('hidden')
}


const login_form = document.getElementById("login-form")
const register_form = document.getElementById("register-form")
login_form.addEventListener('submit', async (e)=>{
    e.preventDefault()
    const username = document.getElementById('login-username').value
    const password = document.getElementById('login-password').value
    try{
        const res= await fetch('/login',{
            'method': 'POST',
            'headers':{
                'Content-Type': 'application/json'
            },
            'body': JSON.stringify({username,password})
        })
        const data= await res.json()
        if(res.ok){
            localStorage.setItem('token',data.token)
            window.location.href = 'dashboarde.html'
        }
        else{
            alert('wrong username or password')
        }
    }
    catch(err){
        alert(err.message)
    }
    
})



register_form.addEventListener('submit', async(e)=>{
    e.preventDefault()
    const username = document.getElementById('register-username').value
    const password = document.getElementById('register-pass').value
    const name = document.getElementById('register-name').value
    try{
        const res = await fetch('/register',{
             'method':'POST',
                'headers':{
                    'Content-Type':'application/json'
                },
                'body': JSON.stringify({username,password,name})
        })
        const data = await res.json()
        if(res.ok){
            alert("registeraton successfully")
        }
    }
    catch(err){
        alert(err.message)
    }
})