
const profession = document.getElementById("profession");

profession.addEventListener("change", function () {

    document.getElementById("studentField").style.display =
        this.value === "Student" ? "block" : "none";

    document.getElementById("professionalField").style.display =
        this.value === "Professional" ? "block" : "none";

    document.getElementById("collegeName").required =
        this.value === "Student";

    document.getElementById("professionDescription").required =
        this.value === "Professional";
});


document.getElementById("contactForm")
.addEventListener("submit", async function (e) {

    e.preventDefault();

    const data = {
        fullName: document.getElementById("fullName").value,
        gender: document.getElementById("gender").value,
        dateOfBirth: document.getElementById("dateOfBirth").value,
        profession: profession.value,

        collegeName:
            profession.value === "Student"
            ? document.getElementById("collegeName").value
            : null,

        professionDescription:
            profession.value === "Professional"
            ? document.getElementById("professionDescription").value
            : null,

        contactNumber: document.getElementById("contactNumber").value,
        contactAddress: document.getElementById("contactAddress").value
    };

    try {

        const response = await fetch("/submit-contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        document.getElementById("message").innerText =
            result.message;

        if (response.ok) {
            this.reset();
            document.getElementById("studentField").style.display = "none";
            document.getElementById("professionalField").style.display = "none";
        }

    } catch (error) {
        document.getElementById("message").innerText =
            "Something went wrong!";
    }
});
