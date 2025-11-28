document.getElementById("feedbackForm").addEventListener("submit", async function(e){
    e.preventDefault();
    const formStatus = document.getElementById("formStatus");
    formStatus.innerHTML = "Sending...";
    const data = new FormData(this);
    const response = await fetch("YOUR_WEB_APP_URL_HERE", { method: "POST", body: data });
    if (response.ok) { formStatus.innerHTML = "Thank you for your feedback!"; this.reset(); }
    else { formStatus.innerHTML = "Error sending feedback."; }
});