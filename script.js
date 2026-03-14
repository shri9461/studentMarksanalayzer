document.addEventListener('DOMContentLoaded', () => {
    let students = [];

    const studentForm = document.getElementById('student-form');
    const studentNameInput = document.getElementById('student-name');
    const studentMarksInput = document.getElementById('student-marks');
    const studentTableBody = document.getElementById('student-table-body');
    const emptyState = document.getElementById('empty-state');
    const avgMarksEl = document.getElementById('avg-marks');
    const maxMarksEl = document.getElementById('max-marks');
    const minMarksEl = document.getElementById('min-marks');
    const searchInput = document.getElementById('search-input');
    const searchResultEl = document.getElementById('search-result');
    const clearAllBtn = document.getElementById('clear-all');
    const sortAscBtn = document.getElementById('sort-asc');
    const sortDescBtn = document.getElementById('sort-desc');

    // Add Student
    studentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = studentNameInput.value.trim();
        const marks = parseInt(studentMarksInput.value);

        if (name && !isNaN(marks)) {
            students.push({ id: Date.now(), name, marks });
            updateUI();
            studentForm.reset();
            studentNameInput.focus();
        }
    });

    // Delete Student
    const deleteStudent = (id) => {
        students = students.filter(s => s.id !== id);
        updateUI();
    };

    // Calculate Stats
    const calculateStats = () => {
        if (students.length === 0) {
            avgMarksEl.innerText = '0.0';
            maxMarksEl.innerText = '0';
            minMarksEl.innerText = '0';
            return;
        }

        let sum = 0;
        let max = students[0].marks;
        let min = students[0].marks;

        students.forEach(s => {
            sum += s.marks;
            if (s.marks > max) max = s.marks;
            if (s.marks < min) min = s.marks;
        });

        const avg = (sum / students.length).toFixed(1);
        avgMarksEl.innerText = avg;
        maxMarksEl.innerText = max;
        minMarksEl.innerText = min;
    };

    // Sorting (Bubble Sort Logic as in C++)
    const bubbleSort = (asc = true) => {
        const n = students.length;
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                if (asc) {
                    if (students[j].marks > students[j + 1].marks) {
                        [students[j], students[j + 1]] = [students[j + 1], students[j]];
                    }
                } else {
                    if (students[j].marks < students[j + 1].marks) {
                        [students[j], students[j + 1]] = [students[j + 1], students[j]];
                    }
                }
            }
        }
        renderTable();
    };

    // Search
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        if (query === '') {
            searchResultEl.innerText = '';
            renderTable();
            return;
        }

        const filtered = students.filter(s => s.name.toLowerCase().includes(query));
        renderTable(filtered);

        if (filtered.length === 0) {
            searchResultEl.innerText = `No students matching "${query}"`;
            searchResultEl.style.color = 'var(--accent)';
        } else {
            searchResultEl.innerText = `Found ${filtered.length} match(es)`;
            searchResultEl.style.color = 'var(--primary)';
        }
    });

    // Render Table
    const renderTable = (data = students) => {
        studentTableBody.innerHTML = '';
        
        if (data.length === 0) {
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        data.forEach(s => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${s.name}</td>
                <td><strong>${s.marks}</strong></td>
                <td><button class="delete-btn" data-id="${s.id}">✕</button></td>
            `;
            studentTableBody.appendChild(row);
        });

        // Add delete listeners
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => deleteStudent(parseInt(btn.dataset.id)));
        });
    };

    // Update Everything
    const updateUI = () => {
        renderTable();
        calculateStats();
    };

    // Event Listeners for Controls
    clearAllBtn.addEventListener('click', () => {
        if (confirm('Clear all student records?')) {
            students = [];
            updateUI();
        }
    });

    sortAscBtn.addEventListener('click', () => bubbleSort(true));
    sortDescBtn.addEventListener('click', () => bubbleSort(false));

});
