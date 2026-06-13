function login(){

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    fetch("/Project_Database/backend/login.php",{

        method:"POST",

        headers:{
            "Content-Type":
            "application/x-www-form-urlencoded"
        },

        body:
        `email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
    })

    .then(response => response.json())

    .then(data => {

        console.log(data);
        alert(JSON.stringify(data));
        if(data.status === "success"){

            localStorage.setItem(
                "idUser",
                data.idUser
            );

            localStorage.setItem(
                "hoTen",
                data.hoTen
            );

            localStorage.setItem(
                "email",
                data.email
            );

            localStorage.setItem(
                "role",
                data.role
            );

            if(data.role === "admin"){

                window.location.href =
                "/Project_Database/home/admin.html";

            }else{

                window.location.href =
                "/Project_Database/home/index.html";
            }
        }
    })

    .catch(error => {

        console.log(error);

        alert("Lỗi kết nối server");
    });
}




const signupForm =
document.getElementById("signupForm");

if(signupForm){

    signupForm.addEventListener("submit",function(e){

        e.preventDefault();

        const fullname =
        document.getElementById("fullname").value;

        const phone =
        document.getElementById("phone").value;

        const email =
        document.getElementById("email").value;

        const password =
        document.getElementById("password").value;

        const confirmPassword =
        document.getElementById("confirmPassword").value;

        if(password !== confirmPassword){

            alert("Mật khẩu xác nhận không khớp");
            return;
        }

        fetch("/Project_Database/backend/register.php",{

            method:"POST",

            headers:{
                "Content-Type":
                "application/x-www-form-urlencoded"
            },

            body:
            `fullname=${encodeURIComponent(fullname)}
            &phone=${encodeURIComponent(phone)}
            &email=${encodeURIComponent(email)}
            &password=${encodeURIComponent(password)}`
        })

        .then(r => r.text())

        .then(data => {

            console.log(data);

            if(data === "success"){

                alert("Đăng ký thành công");

                window.location.href =
                "/Project_Database/signup/login.html";

            }
            else if(data === "email_exists"){

                alert("Email đã tồn tại");
            }
            else{

                alert(data);
            }
        })

        .catch(err => {

            console.log(err);

            alert("Lỗi kết nối server");
        });
    });
}


