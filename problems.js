const repo = "otog-problems";

async function fetchProblems() {
  const table = document.getElementById("problems");
  try {
    const res = await fetch(
      `https://raw.githubusercontent.com/gansuphakan/${repo}/main/meta.json`,
    );
    if (!res.ok) throw new Error(res.status);

    for (const problem of await res.json()) {
      const row = table.insertRow();

      const name = document.createElement("a");
      name.href = problem.link;
      name.textContent = problem.name;
      row.insertCell().appendChild(name);

      const dt = document.createElement("details");
      const sm = document.createElement("summary");
      sm.textContent = "tags";
      dt.textContent = problem.tags
      dt.appendChild(sm);
      dt.className = "tag";
      row.insertCell().appendChild(dt);

      if (problem.solution) {
        const a = document.createElement("a");
        a.href = problem.solution;
        a.textContent = "Solution";
        row.insertCell().appendChild(a);
      }
    }
  } catch (error) {
    table.insertRow().insertCell().textContent = "Failed to load.";
    console.error(error);
  }
}

fetchProblems();