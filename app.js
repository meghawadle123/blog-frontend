const blogForm = document.getElementById("blogForm");
const titleControl = document.getElementById("title");
const contentControl = document.getElementById("content");
const blogsContainer = document.getElementById("blogsContainer");
const Addbtn = document.getElementById("Addbtn");
const updateBtn = document.getElementById("updateBtn");

// const BASE_URL = "http://localhost:3000";

const BASE_URL = "https://blog-backend-production-3b1f.up.railway.app";
let arr = [];

function snackbar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 2000,
        showConfirmButton: false
    });
}

function allBlogs() {
    fetch(`${BASE_URL}/blogs`)
        .then(res => res.json())
        .then(result => {
            arr = result.data;
            createList(arr);
        });
}

allBlogs();
function createList(arr) {
    let result = "";
    arr.forEach(blog => {
        result += `
        <div class="col-md-4 mb-3">
            <div class="card h-100">
                <div class="card-body">
                    <h4>${blog.title}</h4>
                    <p>${blog.content}</p>
                </div>

                <div class="card-footer d-flex justify-content-between">
                    <button class="btn btn-primary btn-sm"
                        onclick="onEdit('${blog.id}')">
                        Edit
                    </button>

                    <button class="btn btn-danger btn-sm"
                        onclick="onRemove('${blog.id}')">
                        Remove
                    </button>
                </div>

            </div>
        </div>
        `;
    });
    blogsContainer.innerHTML = result;
}

function blogSubmitHandler(event) {
    event.preventDefault();
    let blogObj = {
        title: titleControl.value,
        content: contentControl.value
    };
    fetch(`${BASE_URL}/blogs`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(blogObj)
    })
        .then(res => res.json())
        .then(data => {
            allBlogs();
            blogForm.reset();
            snackbar(data.message, "success");
        });
}

function onEdit(id) {
    let blog = arr.find(blog => blog.id == id);
    localStorage.setItem("Edit_ID", id);
    titleControl.value = blog.title;
    contentControl.value = blog.content;
    Addbtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");
}

function updateHandler(event) {
    let Update_id = localStorage.getItem("Edit_ID");
    let updated_obj = {
        title: titleControl.value,
        content: contentControl.value
    }
    fetch(`${BASE_URL}/blogs/${Update_id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updated_obj)
    })
        .then(res => res.json())
        .then(data => {
            allBlogs();
            blogForm.reset();
            Addbtn.classList.remove("d-none");
            updateBtn.classList.add("d-none");
            localStorage.removeItem("Edit_ID");
        });
}

function onRemove(id) {
    let isConfirm = confirm("Are you sure you want to remove this blog?");
    if (!isConfirm) return;
    fetch(`${BASE_URL}/blogs/${id}`, {
        method: "DELETE"
    })
    .then(res => res.json())
    .then(data => {
        allBlogs();
        snackbar(data.message, "success");
    });
}

blogForm.addEventListener("submit", blogSubmitHandler);
updateBtn.addEventListener("click", updateHandler);