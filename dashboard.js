const container = document.getElementById("issueContainer")
const loading = document.getElementById("loading")
const issueCount = document.getElementById("issueCount")
const modal = document.getElementById("modalBox")

let allIssues = []
let currentTab = "all"

async function loadIssues() {

    container.innerHTML = ""
    loading.classList.remove("hidden")

    const res = await fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")
    const data = await res.json()

    allIssues = data.data

    showIssues(allIssues)

    loading.classList.add("hidden")

}

function showIssues(list) {

    container.innerHTML = ""
    issueCount.innerText = list.length

    list.forEach(issue => {

        const card = document.createElement("div")

        const border = issue.status === "open" ? "border-green-500" : "border-purple-600"

        const img = issue.status === "open"
            ? "images/Open-Status.png"
            : "images/Closed-Status.png"

        card.className = `bg-white rounded-xl shadow border-t-4 ${border} p-5 cursor-pointer transition duration-300 hover:-translate-y-1 hover:shadow-lg`

        card.innerHTML = `

<div class="flex justify-between mb-3">

<img src="${img}" class="w-6">

<span class="text-xs font-semibold uppercase">
${issue.priority}
</span>

</div>

<h3 class="font-bold text-lg mb-2">
${issue.title}
</h3>

<p class="text-sm text-gray-500 mb-4">
${issue.description}
</p>

<div class="flex flex-wrap gap-1 mb-3">

${issue.labels?.map(l => `
<span class="badge badge-outline text-xs">${l}</span>
`).join("")}

</div>

<p class="text-xs text-gray-400">
#${issue.id} by <b>${issue.author}</b>
</p>

<p class="text-xs text-gray-400">
${new Date(issue.createdAt).toLocaleDateString()}
</p>

`

        card.onclick = () => openModal(issue.id)

        container.appendChild(card)

    })

}

function changeTab(tab, btn) {

    currentTab = tab

    document.querySelectorAll(".tabBtn").forEach(b => {
        b.classList.remove("bg-indigo-600", "text-white")
    })

    btn.classList.add("bg-indigo-600", "text-white")

    if (tab === "all") {
        showIssues(allIssues)
    }
    else {
        const filtered = allIssues.filter(i => i.status === tab)
        showIssues(filtered)
    }

}

async function searchIssue() {

    const text = document.getElementById("searchInput").value

    if (text === "") {
        loadIssues()
        return
    }

    loading.classList.remove("hidden")

    const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${text}`)
    const data = await res.json()

    let result = data.data

    if (currentTab !== "all") {
        result = result.filter(i => i.status === currentTab)
    }

    showIssues(result)

    loading.classList.add("hidden")

}

async function openModal(id) {

    const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`)
    const data = await res.json()

    const issue = data.data

    const statusColor = issue.status === "open"
        ? "badge-success"
        : "badge-secondary"

    modal.innerHTML = `

<div class="modal-box max-w-3xl rounded-xl p-8">

<form method="dialog">
<button class="btn btn-sm btn-circle btn-ghost absolute right-3 top-3">✕</button>
</form>

<h2 class="text-2xl font-bold mb-2">
${issue.title}
</h2>

<div class="flex items-center gap-3 mb-5">

<span class="badge ${statusColor} text-white uppercase">
${issue.status}
</span>

<span class="text-sm text-gray-500">
Opened by <b>${issue.author}</b> • ${new Date(issue.createdAt).toDateString()}
</span>

</div>

<div class="flex flex-wrap gap-2 mb-6">

${issue.labels?.map(label => `
<span class="badge badge-outline">${label}</span>
`).join("")}

</div>

<p class="text-gray-600 mb-6 leading-relaxed">
${issue.description}
</p>

<div class="flex justify-between bg-slate-50 p-5 rounded-lg">

<div>
<p class="text-xs text-gray-400">ASSIGNEE</p>
<p class="font-semibold">${issue.author}</p>
</div>

<div>
<p class="text-xs text-gray-400">PRIORITY</p>
<p class="font-semibold uppercase">${issue.priority}</p>
</div>

</div>

<div class="modal-action">

<form method="dialog">
<button class="btn bg-indigo-600 text-white border-none">
Close
</button>
</form>

</div>

</div>

`

    modal.showModal()

}

loadIssues()