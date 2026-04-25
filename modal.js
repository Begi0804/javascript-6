const openbtn = document.querySelector(".open")
const modal = document.querySelector(".modal_container")
openbtn.addEventListener("click",()=>{
	modal.classList.remove("hide")
})
const closebtn=document.querySelector(".close")
closebtn.addEventListener("click",()=>{
	modal.classList.add("hide")
})
const bosbtn=document.querySelector(".bos")
const btn=document.querySelector(".btn")
btn.addEventListener("click",()=>{
	btn.classList.add("bos")
})
const h2=document.querySelector("h2")
const massage=document.querySelector(".massage")
const my_form=document.querySelector(".myform")
my_form.addEventListener("submit",(e)=>{
	e.preventDefault()
	const username=my_form.username.value
	const parol1=my_form.parol1.value
	const parol2=my_form.parol2.value
	if (parol1==parol2) {
		h2.textContent = "Username: " + username + " Password: " + parol1
		my_form.reset()
	}
	else{
		massage.classList.remove("hide")
	}
	my_form.reset()
	
})









// h2.textContent = `Username: ${username} password: ${parol1} `
// console.log(username, parol1, parol2)