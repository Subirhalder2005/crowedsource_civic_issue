// admin.js

const table =
document.querySelector("table");

for(let i = 0; i < localStorage.length; i++) {

    const key =
    localStorage.key(i);

    if(key.startsWith("USK")) {

        const complaint =
        JSON.parse(
            localStorage.getItem(key)
        );

        const row =
        document.createElement("tr");

        row.innerHTML = `
        <td>${complaint.complaintId}</td>
    
        <td>
            <img src="${complaint.image}"
                 width="120"
                 height="100"
                 alt="Complaint Image">
        </td>
    
        <td>${complaint.description}</td>
    
        <td>
            ${complaint.latitude},
            ${complaint.longitude}
        </td>
    
        <td>
            <select onchange="
                updateStatus(
                    '${complaint.complaintId}',
                    this.value
                )">
    
                <option ${complaint.status==="Pending" ? "selected" : ""}>
                    Pending
                </option>
    
                <option ${complaint.status==="Processing" ? "selected" : ""}>
                    Processing
                </option>
    
                <option ${complaint.status==="Resolved" ? "selected" : ""}>
                    Resolved
                </option>
    
            </select>
        </td>
    `;

        table.appendChild(row);
    }
}

function updateStatus(id, status) {

    const complaint =
    JSON.parse(
        localStorage.getItem(id)
    );

    complaint.status = status;

    localStorage.setItem(
        id,
        JSON.stringify(complaint)
    );

    alert("Status Updated");
}