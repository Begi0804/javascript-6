const add_btn = document.querySelector(".add_btn")
const Remove_btn = document.querySelector(".Remove_btn")
const list =document.querySelector("ul")
add_btn.addEventListener("click",()=>{
	const li=document.createElement("li")
	li.textContent=" 👋 nima gap "
	list.prepend(li)
})

Remove_btn.addEventListener("click",()=>{
	list.remove()
})
const h1 = document.querySelector("h1")
const my_form = document.querySelector(".my_form")
my_form.addEventListener("submit",(e)=>{
	e.preventDefault()
	const user_name =my_form.user_name.value
	const parol = my_form.parol.value
	console.log(user_name,parol);
	
	h1.textContent+=`Username ${user_name} password ${parol}  `
	my_form.reset()
})	