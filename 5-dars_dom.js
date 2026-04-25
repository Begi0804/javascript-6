const li=document.querySelector("li")
const list=document.querySelector("ul")
const addbtn=document.querySelector(".addbtn")

addbtn.addEventListener("click",()=>{
	const li = document.createElement("li")
	li.textContent = " 👋 nima gap "
	list.prepend(li)
})
const h3=document.querySelector("h3")
const h2 = document.querySelector("h2")
const myform = document.querySelector(".myform")
myform.addEventListener("submit", (e) => {
	e.preventDefault()
	const username = myform.username.value
	const parol1 = myform.parol1.value
	const parol2 = myform.parol2.value
	if (parol1 == parol2) {
		h3.textContent = "Username: " + username 
		h2.textContent = " Password: " + parol1
		myform.reset()
		myform.style.border="4px solid green"
	}
	else {
		myform.style.border = "3px solid red"
	}

})