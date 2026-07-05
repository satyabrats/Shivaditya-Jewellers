/*==================================
        Contact Form
==================================*/

const contactForm = document.getElementById("contact-form");

if(contactForm){

    contactForm.addEventListener("submit", function(e){

        e.preventDefault();

        const name =
        document.getElementById("name").value.trim();

        const phone =
        document.getElementById("phone").value.trim();

        const interest =
        document.getElementById("interest").value;

        const message =
        document.getElementById("message").value.trim();

        /* Validation */

        if(name.length < 3){

            showToast("Please enter your full name.","error");

            return;

        }

        if(!/^[6-9]\d{9}$/.test(phone)){

            showToast("Enter a valid mobile number.","error");

            return;

        }

        /* WhatsApp Message */

        const whatsappMessage =

`Hello Shivaditya Jewellers,

A new enquiry has been submitted.

━━━━━━━━━━━━━━━━━━

👤 Name :
${name}

📱 Mobile :
${phone}

💍 Interest :
${interest}

💬 Message :
${message || "No message"}

━━━━━━━━━━━━━━━━━━

Please contact me.

Thank You.`;
showToast("Redirecting to WhatsApp 💬","success");

        window.open(

`https://wa.me/919795036150?text=${encodeURIComponent(whatsappMessage)}`,

"_blank"

        );

        contactForm.reset();

    });

}
/*==================================
        FAQ Accordion
==================================*/

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

    question.addEventListener("click", () => {

        const item = question.parentElement;

        const answer = item.querySelector(".faq-answer");

        document.querySelectorAll(".faq-item").forEach(faq => {

            if (faq !== item) {

                faq.classList.remove("active");

                faq.querySelector(".faq-answer").style.maxHeight = null;

            }

        });

        item.classList.toggle("active");

        if (item.classList.contains("active")) {

            answer.style.maxHeight = answer.scrollHeight + "px";

        } else {

            answer.style.maxHeight = null;

        }

    });

});