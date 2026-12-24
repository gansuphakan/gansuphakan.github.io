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
      const name = row.insertCell();
      name.textContent = problem.name;
      const tag = row.insertCell();
      tag.textContent = problem.tags;
      tag.className = "tag";
      if (problem.solution) {
        const solution = row.insertCell();
        const a = document.createElement("a");
        a.href = problem.solution;
        a.textContent = "Solution";
        solution.appendChild(a);
      }
    }
  } catch (error) {
    table.insertRow().insertCell().textContent = "Failed to load.";
    console.error(error);
  }
}

fetchProblems();