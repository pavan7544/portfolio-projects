document.addEventListener("DOMContentLoaded", function () {

    // Booking Form Validation
    const bookingForm = document.getElementById("bookingForm");
    if (bookingForm) {
        bookingForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const from = document.getElementById("from").value.trim();
            const to = document.getElementById("to").value.trim();
            const time = document.getElementById("time").value;
            const carPreference = document.getElementById("car-preference").value;

            if (from === "" || to === "" || time === "") {
                alert("Please fill out all fields before booking.");
                return;
            }

            // Redirect to ticket page with all booking details
            const query = `from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&time=${encodeURIComponent(time)}&carPreference=${encodeURIComponent(carPreference)}`;
            window.location.href = `ticket.html?${query}`;
        });
    }

    // Contact Form Validation
    const contactForm = document.forms["frmContact"];
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            const name = document.getElementById("txtName").value.trim();
            const email = document.getElementById("txtEmail").value.trim();
            const phone = document.getElementById("txtPhone").value.trim();
            const message = document.getElementById("txtMessage").value.trim();

            if (name === "" || email === "" || phone === "" || message === "") {
                alert("All fields are required.");
                event.preventDefault();
            }
        });
    }

    // Price Estimation
    if (priceButton) {
        priceButton.addEventListener("click", function () {
            const kms = parseFloat(document.getElementById("kms").value);
            const carPreference = parseInt(document.getElementById("car-preference").value);
    
            if (kms > 0 && carPreference) {
                fetch("http://localhost:5000/predict", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        distance: kms,
                        car_type: carPreference
                    })
                })
                .then(response => response.json())
                .then(data => {
                    document.getElementById("result").innerText = `Estimated Fare: ₹${data.fare}`;
                })
                
            } else {
                document.getElementById("result").innerText = "Please enter a valid distance and car type.";
            }
        });
    }
    

    // Sign-in & Signup Logic
    const loginBtn = document.getElementById("loginBtn");
    const signupBtn = document.getElementById("signupBtn");
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    if (loginBtn && signupBtn && loginForm && signupForm) {
        loginBtn.addEventListener("click", () => {
            loginForm.classList.add("active");
            signupForm.classList.remove("active");
            loginBtn.classList.add("active");
            signupBtn.classList.remove("active");
        });

        signupBtn.addEventListener("click", () => {
            signupForm.classList.add("active");
            loginForm.classList.remove("active");
            signupBtn.classList.add("active");
            loginBtn.classList.remove("active");
        });

        // Login Form Submission
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const email = document.getElementById("loginEmail").value;
            const password = document.getElementById("loginPassword").value;

            if (!email || !password) {
                alert("Please fill in all fields.");
            } else {
                alert("Login Successful!");
                window.location.href = "index.html";
            }
        });

        // Signup Form Submission
        signupForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const name = document.getElementById("signupName").value;
            const email = document.getElementById("signupEmail").value;
            const password = document.getElementById("signupPassword").value;

            if (!name || !email || !password) {
                alert("Please fill in all fields.");
            
            } else {
                alert("Signup Successful!");
                window.location.href = "index.html";
            }
        });
    }
});
