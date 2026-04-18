let activities = JSON.parse(localStorage.getItem('activities')) || [];

const form = document.getElementById("form");
const name = document.getElementById("name");
const category = document.getElementById("category");
const date = document.getElementById("date");

const activityLog = document.getElementById("activity-log");
const filterCategory = document.getElementById("filter-category");

filterCategory.addEventListener('change', function() {
    const selectedCategory = filterCategory.value;

    if (selectedCategory === "all") {
        logActivities(activities);
        return;
    }

    const filteredActivities = activities.filter(activity => activity.category === selectedCategory);
    logActivities(filteredActivities);
})

form.addEventListener('submit', function(e) {
    e.preventDefault();
    const newActivity = {
        id : Date.now(),
        name : name.value,
        category : category.value,
        date : date.value
    }

    activities.push(newActivity);
    localStorage.setItem('activities', JSON.stringify(activities));
    form.reset();
    logActivities(activities);
})

function logActivities(activities) {
    activityLog.innerHTML = "";

    if (activities.length === 0) {
        activityLog.textContent = "No activities logged yet. Add one above!";
        return;
    }

    const ul = document.createElement("ul");
    const fragment = document.createDocumentFragment();

    activities.forEach(activity => {
        const li = document.createElement("li");

        li.innerHTML = `
            <h3>${activity.name}</h3>
            <p><strong>Category:</strong> ${activity.category}</p>
            <p><strong>Date:</strong> ${activity.date}</p>
        `;

        fragment.appendChild(li);
    });

    ul.appendChild(fragment);
    activityLog.appendChild(ul);
}

logActivities(activities);