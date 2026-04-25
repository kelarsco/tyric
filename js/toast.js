const notification = document.querySelector(".notification"),
buttons = document.querySelectorAll(".buttons .btn");

const toastDetails = {
    timer: 5000,

    info: {
        icon: "fa-circle-info",
        text: "info: request for this course in the inbox",
    }
}

const removeToast = (toast) =>{
    toast.classList.add("hide");
    setTimeout(() =>  toast.remove(toast), 500);
}
const createToast = (id) =>{
    const  {icon, text} = toastDetails[id];
    const toast = document.createElement("li");
    toast.className = `toast ${id}`;
    toast.innerHTML = `<div class="column">
                        <i class="fa-solid ${icon}"></i>
                    <span>${text}</span>
                    </div>
                    <i class="fa-solid fa-xmark" onclick="removeToast(this.parentElement)" ></i>`;
                    notification.appendChild(toast);
                    setTimeout(() => removeToast(toast), toastDetails.timer);
}
buttons.forEach(btn =>{
    btn.addEventListener("click", () => createToast(btn.id)); 
});

