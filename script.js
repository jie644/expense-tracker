class ExpenseManager {
    constructor() {
        this.expenses = [];
        this.init();
    }

    init() {
        this.loadFromStorage();
        this.bindEvents();
        this.render();
        this.setTodayDate();
    }

    setTodayDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('date').value = today;
    }

    loadFromStorage() {
        const stored = localStorage.getItem('expenses');
        if (stored) {
            this.expenses = JSON.parse(stored);
        }
    }

    saveToStorage() {
        localStorage.setItem('expenses', JSON.stringify(this.expenses));
    }

    bindEvents() {
        document.getElementById('expenseForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addExpense();
        });

        document.getElementById('clearAllBtn').addEventListener('click', () => {
            if (confirm('确定要清空所有记录吗？')) {
                this.clearAll();
            }
        });

        document.getElementById('editForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.updateExpense();
        });

        document.getElementById('closeModal').addEventListener('click', () => this.closeModal());
        document.getElementById('cancelEdit').addEventListener('click', () => this.closeModal());

        document.getElementById('editModal').addEventListener('click', (e) => {
            if (e.target.id === 'editModal') {
                this.closeModal();
            }
        });
    }

    addExpense() {
        const date = document.getElementById('date').value;
        const category = document.getElementById('category').value;
        const description = document.getElementById('description').value;
        const amount = parseFloat(document.getElementById('amount').value);

        const expense = {
            id: Date.now(),
            date,
            category,
            description,
            amount,
            createdAt: new Date().toISOString()
        };

        this.expenses.unshift(expense);
        this.saveToStorage();
        this.render();
        this.resetForm();
    }

    resetForm() {
        document.getElementById('expenseForm').reset();
        this.setTodayDate();
    }

    editExpense(id) {
        const expense = this.expenses.find(e => e.id === id);
        if (!expense) return;

        document.getElementById('editId').value = expense.id;
        document.getElementById('editDate').value = expense.date;
        document.getElementById('editCategory').value = expense.category;
        document.getElementById('editDescription').value = expense.description;
        document.getElementById('editAmount').value = expense.amount;

        this.openModal();
    }

    updateExpense() {
        const id = parseInt(document.getElementById('editId').value);
        const index = this.expenses.findIndex(e => e.id === id);

        if (index !== -1) {
            this.expenses[index] = {
                ...this.expenses[index],
                date: document.getElementById('editDate').value,
                category: document.getElementById('editCategory').value,
                description: document.getElementById('editDescription').value,
                amount: parseFloat(document.getElementById('editAmount').value)
            };
            this.saveToStorage();
            this.render();
            this.closeModal();
        }
    }

    deleteExpense(id) {
        if (confirm('确定要删除这条记录吗？')) {
            this.expenses = this.expenses.filter(e => e.id !== id);
            this.saveToStorage();
            this.render();
        }
    }

    clearAll() {
        this.expenses = [];
        this.saveToStorage();
        this.render();
    }

    openModal() {
        document.getElementById('editModal').classList.add('active');
    }

    closeModal() {
        document.getElementById('editModal').classList.remove('active');
    }

    formatDate(dateStr) {
        const date = new Date(dateStr);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    formatCurrency(amount) {
        return '¥' + amount.toFixed(2);
    }

    getStats() {
        const total = this.expenses.reduce((sum, e) => sum + e.amount, 0);
        const count = this.expenses.length;
        const avg = count > 0 ? total / count : 0;
        return { total, count, avg };
    }

    renderStats() {
        const stats = this.getStats();
        document.getElementById('totalAmount').textContent = this.formatCurrency(stats.total);
        document.getElementById('totalCount').textContent = stats.count;
        document.getElementById('avgAmount').textContent = this.formatCurrency(stats.avg);
    }

    renderList() {
        const container = document.getElementById('expensesList');

        if (this.expenses.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📝</div>
                    <p class="empty-text">暂无报账记录，点击上方添加第一条</p>
                </div>
            `;
            return;
        }

        container.innerHTML = this.expenses.map(expense => `
            <div class="expense-item">
                <div class="expense-date">${this.formatDate(expense.date)}</div>
                <div class="expense-category">${expense.category}</div>
                <div class="expense-description">${expense.description}</div>
                <div class="expense-amount">${this.formatCurrency(expense.amount)}</div>
                <div class="expense-actions">
                    <button class="btn btn-edit" onclick="expenseManager.editExpense(${expense.id})">编辑</button>
                    <button class="btn btn-danger" onclick="expenseManager.deleteExpense(${expense.id})">删除</button>
                </div>
            </div>
        `).join('');
    }

    render() {
        this.renderStats();
        this.renderList();
    }
}

const expenseManager = new ExpenseManager();
