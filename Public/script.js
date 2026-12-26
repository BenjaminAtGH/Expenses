document.addEventListener("DOMContentLoaded", () => {

    const tbody =
        document.querySelector("#expenseTable tbody");


    // =========================
    // INSERT ROW
    // =========================

    function insertRow() {

        const date =
            document.getElementById("date").value;

        const category =
            document.getElementById("category").value;

        const item =
            document.getElementById("item").value;

        const amount =
            document.getElementById("amount").value;

        const price =
            document.getElementById("price").value;


        // Create new table row
        const row =
            tbody.insertRow();


        // Date
        row.insertCell(0).innerText =
            date;


        // Category
        row.insertCell(1).innerText =
            category;


        // Item
        row.insertCell(2).innerText =
            item;


        // Amount
        row.insertCell(3).innerText =
            amount;


        // Price
        row.insertCell(4).innerText =
            price;


        // =========================
        // DELETE BUTTON
        // =========================

        const deleteCell =
            row.insertCell(5);

        const deleteButton =
            document.createElement("button");

        deleteButton.innerText = "-";

        deleteButton.classList.add(
            "delete-button"
        );


        deleteButton.addEventListener(
            "click",
            () => {

                tbody.removeChild(row);

            }
        );


        deleteCell.appendChild(
            deleteButton
        );

    }


    // =========================
    // ADD EXPENSE
    // =========================

    document
        .getElementById("addExpense")
        .addEventListener("click", () => {

            insertRow();

        });


    // =========================
    // CLEAR EXPENSES
    // =========================

    document
        .getElementById("clearExpenses")
        .addEventListener("click", () => {

            tbody.innerHTML = "";

        });


    // =========================
    // GET EXPENSES
    // =========================

    function getExpenses() {

        const expenses = [];

        const rows =
            tbody.querySelectorAll("tr");


        rows.forEach(row => {

            const cells =
                row.querySelectorAll("td");


            // Make sure the row has
            // the expected number of cells
            if (cells.length < 5) {
                return;
            }


            expenses.push([

                cells[0].textContent.trim(),

                cells[1].textContent.trim(),

                cells[2].textContent.trim(),

                cells[3].textContent.trim(),

                cells[4].textContent.trim()

            ]);

        });


        return expenses;

    }


    // =========================
    // SUBMIT
    // =========================

    document
        .getElementById("submit")
        .addEventListener("click", async () => {

            const expenses =
                getExpenses();


            console.log(
                "Expenses:",
                expenses
            );


            // Don't submit empty table
            if (expenses.length === 0) {

                alert(
                    "No expenses to submit."
                );

                return;

            }


            try {

                const response =
                    await fetch(
                        "/results",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(
                                    expenses
                                )
                        }
                    );


                const result =
                    await response.json();


                console.log(
                    "Server response:",
                    result
                );


                if (!response.ok) {

                    throw new Error(
                        result.error ||
                        result.message ||
                        "Server error"
                    );

                }


                if (result.success) {

                    alert(
                        "Expenses saved successfully!"
                    );


                    // Clear table after successful save
                    tbody.innerHTML = "";

                }

            } catch (error) {

                console.error(
                    "Submit error:",
                    error
                );


                alert(
                    "Failed to save expenses."
                );

            }

        });


    // =========================
    // ENTER → NEXT INPUT
    // =========================

    const fields =
        document.querySelectorAll(
            ".inputs input, .inputs select"
        );


    fields.forEach(
        (field, index) => {

            field.addEventListener(
                "keydown",
                (e) => {

                    if (e.key !== "Enter") {
                        return;
                    }


                    e.preventDefault();


                    // Go to next field
                    if (
                        index <
                        fields.length - 1
                    ) {

                        fields[
                            index + 1
                        ].focus();

                    }

                    // Last field
                    else {

                        insertRow();

                        fields[0].focus();

                    }

                }
            );

        }
    );

});