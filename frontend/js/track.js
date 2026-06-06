// track.js

document.querySelector("button")
.addEventListener("click", () => {

    const complaintId =
        document.querySelector("input").value;

    const complaint =
        JSON.parse(
            localStorage.getItem(complaintId)
        );

    if (!complaint) {

        alert("Complaint Not Found");

        return;
    }

    document.querySelector(".status-box")
    .innerHTML = `

        <h3>Complaint Details</h3>

        <p>
        Complaint ID:
        ${complaint.complaintId}
        </p>

        <p>
        Status:
        ${complaint.status}
        </p>

        <p>
        Date:
        ${complaint.date}
        </p>

    `;
});