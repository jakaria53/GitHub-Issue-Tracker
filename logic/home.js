const manageSpinner = (status) => {
    if (status == true) {
        document.getElementById('loading-box').classList.remove('hidden');
        document.getElementById('issues-card-grid').classList.add('hidden');
    }
    else {
        document.getElementById('loading-box').classList.add('hidden');
        document.getElementById('issues-card-grid').classList.remove('hidden');
    }
}

function searchIssues() {
    const inputValue = document.getElementById('search-field').value.trim();
    if (!inputValue) {
        loadHomepage();
        return;
    }
    manageSpinner(true);
    const url = `https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${inputValue}`;
    fetch(url)
        .then((response) => response.json())
        .then((data) => displayIssues(data.data));

    document.getElementById('search-field').value = '';
}


function setActiveButton(activeId) {
    ['tab-all-btn', 'tab-open-btn', 'tab-closed-btn'].forEach(id => {
        const btn = document.getElementById(id);
        if (id === activeId) {
            btn.classList.remove('btn-outline');
            btn.classList.add('btn-primary');
        } else {
            btn.classList.add('btn-outline');
            btn.classList.remove('btn-primary');
        }
    });
}

function loadHomepage() {
    manageSpinner(true);
    const url = "https://phi-lab-server.vercel.app/api/v1/lab/issues";
    fetch(url)
        .then((response) => response.json())
        .then((data) => displayIssues(data.data));
}

function displayIssues(issues) {

    const issuesContainer = document.getElementById("issues-summary");
    issuesContainer.innerHTML = "";

    const div = document.createElement("div");

    div.innerHTML = `
        <div class="flex justify-between">
            <div class="flex items-center gap-4">
                <div class="rounded-full p-2 bg-[#ECE4FF]">
                    <img src="assets/Aperture.png"/>
                </div>
                <div>
                    <h4 class="font-semibold text-xl">${issues.length} Issues</h4>
                    <p class="text-[#64748B]">Track and manage your project issues</p>
                </div>
            </div>

            <div class="flex flex-row items-center gap-4">
                <p><i class="text-green-500 mr-2 fa-solid fa-circle text-[12px]"></i>Open</p>
                <p><i class="text-purple-500 mr-2 fa-solid fa-circle text-[12px]"></i>Closed</p>
            </div>
        </div>
    `;

    issuesContainer.appendChild(div);


    const cardsContainer = document.getElementById("issues-card-grid");
    cardsContainer.innerHTML = "";

    issues.forEach((issue) => {

        const div = document.createElement("div");

        let priority = issue.priority ? issue.priority.trim() : '';

        let priorityClass =
            priority === 'high' ? 'badge-secondary'
                : priority === 'medium' ? 'badge-warning'
                :priority === 'low' ? 'badge-success'
                    : 'badge-ghost';

        let borderClass =
            issue.status === 'open'
                ? 'border-green-500'
                : 'border-purple-500';


        div.innerHTML = `

        <div onclick="modalView('${issue.id}')" 
        class="card bg-base-100 shadow-lg border-t-6 ${borderClass} border-primary w-full h-full cursor-pointer">

            <div class="card-body">

                <div class="flex gap-3 justify-between">

                    <img src="assets/Open-Status.png" class="w-6 h-6">

                    <div class="badge badge-soft font-medium ${priorityClass}">
                    ${issue.priority}
                    </div>

                </div>

                <p class="text-sm font-bold">${issue.title}</p>

                <p class="line-clamp-2 text-xs text-[#64748B]">
                ${issue.description}
                </p>


                <div class="flex flex-wrap gap-2">

                ${issue.labels.map(label => `
                    <div class="badge badge-soft">
                    ${label}
                    </div>
                `).join('')}

                </div>

                <div class="divider"></div>

                <p class="text-[#64748B]">#${issue.id} by ${issue.author}</p>

                <p class="text-[#64748B]">
                ${new Date(issue.createdAt).toISOString().split('T')[0]}
                </p>

            </div>

        </div>

        `;

        cardsContainer.appendChild(div);

    });

    manageSpinner(false);

}

loadHomepage();


function loadClosedIssues() {
    manageSpinner(true);
    const url = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

    fetch(url)
        .then((response) => response.json())
        .then((data) => {

            const closedIssues = data.data.filter(issue => issue.status === 'closed');

            displayIssues(closedIssues);

        });
}


const modalView = async (id) => {

    const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`);

    const data = await res.json();

    const issue = data.data;

    displayModal(issue);

}


displayModal = (issue) => {

    const modalContent = document.getElementById('issue-modal-body');

    let priority = issue.priority ? issue.priority.trim() : '';

    let priorityClass =
    priority === "high"
        ? "bg-red-500 text-white"
        : priority === "medium"
        ? "bg-orange-500 text-white"
        : priority === "low"
        ? "bg-green-500 text-white"
        : "bg-gray-300 text-black";

    let statusColor =
        issue.status === 'open'
            ? 'badge-success text-white'
            : 'bg-purple-500 text-white';


    modalContent.innerHTML = `

        <div class="rounded-t pt-4">

            <div class="flex justify-between items-start mb-3">

                <h3 class="text-lg font-bold">${issue.title}</h3>

            </div>

            <div class="flex items-center gap-3 mb-4">

                <div class="badge ${statusColor}">
                ${issue.status}
                </div>

                <p>Opened by ${issue.author}</p>

                <p>${new Date(issue.createdAt).toLocaleDateString()}</p>

            </div>

            <p class="mb-3">${issue.description}</p>


            <div class="card bg-base-100 w-full shadow-sm">

                <div class="card-body grid grid-cols-2">

                    <div>
                        <p>Assignee:</p>
                        <p class="font-semibold">${issue.assignee}</p>
                    </div>

                    <div>
                        <p>Priority:</p>
                        <div class="badge ${priorityClass}">
                        ${priority}
                        </div>
                    </div>

                </div>

            </div>

        </div>
    `;

    document.getElementById('issue-modal').showModal();

}


function loadOpenIssues() {

    manageSpinner(true);

    const url = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

    fetch(url)
        .then((response) => response.json())
        .then((data) => {

            const openIssues = data.data.filter(issue => issue.status === 'open');

            displayIssues(openIssues);

        });

}