// DOM Elements
const foodList = document.getElementById('foodList');
const addFoodForm = document.getElementById('addFoodForm');
const editModal = new bootstrap.Modal(document.getElementById('editModal'));
const editFoodForm = document.getElementById('editFoodForm');
const editFoodId = document.getElementById('editFoodId');
const editFoodName = document.getElementById('editFoodName');
const editCalories = document.getElementById('editCalories');

// Load foods when page loads
loadFoods();

// Add new food
addFoodForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('foodName').value;
    const calories = document.getElementById('calories').value;

    try {
        const response = await fetch('/food', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, calories }),
        });

        if (response.ok) {
            addFoodForm.reset();
            loadFoods();
        } else {
            const data = await response.json();
            alert(data.message || 'Error adding food');
        }
    } catch (error) {
        alert('Error adding food');
    }
});

// Load all foods
async function loadFoods() {
    try {
        const response = await fetch('/foods');
        const foods = await response.json();
        displayFoods(foods);
    } catch (error) {
        alert('Error loading foods');
    }
}

// Display foods in cards
function displayFoods(foods) {
    foodList.innerHTML = foods.map(food => `
        <div class="col-md-4 food-card">
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title">${food.name}</h5>
                    <p class="card-text">Calories: ${food.calories}</p>
                    <button onclick="openEditModal('${food._id}', '${food.name}', ${food.calories})" 
                            class="btn btn-primary btn-sm">
                        Edit
                    </button>
                    <button onclick="deleteFood('${food._id}')" 
                            class="btn btn-danger btn-sm">
                        Delete
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Open edit modal with food data
function openEditModal(id, name, calories) {
    editFoodId.value = id;
    editFoodName.value = name;
    editCalories.value = calories;
    editModal.show();
}

// Save edited food
document.getElementById('saveEdit').addEventListener('click', async () => {
    const id = editFoodId.value;
    const name = editFoodName.value;
    const calories = editCalories.value;

    try {
        const response = await fetch(`/food/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, calories }),
        });

        if (response.ok) {
            editModal.hide();
            loadFoods();
        } else {
            const data = await response.json();
            alert(data.message || 'Error updating food');
        }
    } catch (error) {
        alert('Error updating food');
    }
});

// Delete food
async function deleteFood(id) {
    if (confirm('Are you sure you want to delete this food?')) {
        try {
            const response = await fetch(`/food/${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                loadFoods();
            } else {
                const data = await response.json();
                alert(data.message || 'Error deleting food');
            }
        } catch (error) {
            alert('Error deleting food');
        }
    }
}