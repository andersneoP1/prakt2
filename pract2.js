// Счётчик уникальных id для каждой записи расходов
let currentId = 1;

// Трекер расходов с двумя списками, активный список выбирается динамически
const expenseTracker = {
    expenses1: [],
    expenses2: [],
    currentExpenses: "expenses1",

    // Возвращает активный массив расходов
    getActiveArray() {
        return this[this.currentExpenses];
    },

    // Возвращает читаемое имя текущего списка
    getActiveName() {
        return this.currentExpenses === "expenses1" ? "Список 1" : "Список 2";
    },

    // Меняет активный список расходов
    switchExpenseArray() {
        this.currentExpenses = this.currentExpenses === "expenses1" ? "expenses2" : "expenses1";
        console.log(`Переключено на ${this.getActiveName()}`);
    },

    // Добавляет новый расход в активный список
    addExpense() {
        const title = prompt("Введите название расхода:")?.trim();
        const amount = Number(prompt("Введите сумму расхода:"));
        const category = prompt("Введите категорию расхода:")?.trim();

        if (!title || !category || !Number.isFinite(amount) || amount <= 0) {
            console.log("Ошибка: некорректные данные. Расход не добавлен.");
            return;
        }

        this.getActiveArray().push({
            id: currentId++,
            title,
            amount,
            category,
        });

        console.log(`Добавлено: ${title} — ${amount} руб. (${category})`);
    },

    // Показывает все расходы из активного списка
    printAllExpenses() {
        const expenses = this.getActiveArray();
        if (expenses.length === 0) {
            console.log("Список пуст");
            return;
        }

        console.log(`Все расходы (${this.getActiveName()}):`);
        expenses.forEach((expense, index) => {
            console.log(`${index + 1}. [${expense.id}] ${expense.title} — ${expense.amount} руб. (${expense.category})`);
        });
    },

    // Показывает сумму всех расходов в активном списке
    getTotalAmount() {
        const total = this.getActiveArray().reduce((sum, expense) => sum + expense.amount, 0);
        console.log(`Общий баланс (${this.getActiveName()}): ${total} руб.`);
    },

    // Фильтрует расходы по категории
    filterByCategory() {
        const category = prompt("Введите категорию:")?.trim();
        if (!category) {
            console.log("Ошибка: категория не может быть пустой.");
            return;
        }

        const filtered = this.getActiveArray().filter(
            (expense) => expense.category.toLowerCase() === category.toLowerCase()
        );

        if (filtered.length === 0) {
            console.log("Ничего не найдено");
            return;
        }

        console.log(`Расходы в категории "${category}":`);
        filtered.forEach((expense, index) => {
            console.log(`${index + 1}. ${expense.title} — ${expense.amount} руб.`);
        });
    },

    // Ищет расход по названию
    findExpenseByTitle() {
        const title = prompt("Введите название:")?.trim();
        if (!title) {
            console.log("Ошибка: название не может быть пустым.");
            return;
        }

        const found = this.getActiveArray().find(
            (expense) => expense.title.toLowerCase() === title.toLowerCase()
        );

        if (!found) {
            console.log("Не найдено");
            return;
        }

        console.log(`Найдено: [${found.id}] ${found.title} — ${found.amount} руб. (${found.category})`);
    },

    // Удаляет расход по id
    deleteExpense() {
        const id = Number(prompt("Введите id для удаления:"));
        if (!Number.isInteger(id) || id <= 0) {
            console.log("Ошибка: неверный id.");
            return;
        }

        const expenses = this.getActiveArray();
        const index = expenses.findIndex((expense) => expense.id === id);

        if (index === -1) {
            console.log("Не найдено");
            return;
        }

        const [removed] = expenses.splice(index, 1);
        console.log(`Удалено: ${removed.title} — ${removed.amount} руб.`);
    },

    // Показывает сумму расходов для каждой категории
    getCategoryStatistics() {
        const expenses = this.getActiveArray();
        if (expenses.length === 0) {
            console.log("Нет расходов для анализа.");
            return;
        }

        const stats = expenses.reduce((acc, expense) => {
            acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
            return acc;
        }, {});

        console.log(`Статистика по категориям (${this.getActiveName()}):`);
        Object.entries(stats).forEach(([category, sum]) => {
            console.log(`${category}: ${sum} руб.`);
        });
    },

    // Создаёт текст меню для prompt
    buildMenu() {
        return [
            `Активный список: ${this.getActiveName()}`,
            "1 - Добавить расход",
            "2 - Показать все расходы",
            "3 - Показать общий баланс",
            "4 - Фильтровать по категории",
            "5 - Найти расход по названию",
            "6 - Удалить расход по id",
            "7 - Показать статистику по категориям",
            "8 - Переключить массив расходов",
            "0 - Выйти",
        ].join("\n");
    },
};

// Основной цикл программы: показывает меню и выполняет выбранные действия
function main() {
    let choice = prompt(expenseTracker.buildMenu());

    while (choice !== "0") {
        switch (choice) {
            case "1":
                expenseTracker.addExpense();
                break;
            case "2":
                expenseTracker.printAllExpenses();
                break;
            case "3":
                expenseTracker.getTotalAmount();
                break;
            case "4":
                expenseTracker.filterByCategory();
                break;
            case "5":
                expenseTracker.findExpenseByTitle();
                break;
            case "6":
                expenseTracker.deleteExpense();
                break;
            case "7":
                expenseTracker.getCategoryStatistics();
                break;
            case "8":
                expenseTracker.switchExpenseArray();
                break;
            default:
                console.log("Неверный выбор. Пожалуйста, попробуйте снова.");
                break;
        }

        choice = prompt(expenseTracker.buildMenu());
    }

    console.log("Выход. До встречи!");
}

main();
