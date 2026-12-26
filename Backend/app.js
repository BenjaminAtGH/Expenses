import express from "express";
import { google } from "googleapis";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import db from "./db.js";
import categoryRoutes from "./routes/category_rut.js";

// ===============================
// PATH SETUP
// ===============================

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ===============================
// EXPRESS SETUP
// ===============================

const app = express();

app.use(cors());
app.use(express.json());

// Serve files from Public folder
app.use(
    express.static(
        path.join(__dirname, "..", "Public")
    )
);

// ===============================
// GOOGLE SHEETS SETUP
// ===============================

const auth = new google.auth.GoogleAuth({
    keyFile: "./Backend/services/formsurveilans-d75a1fbde04a.json",
    scopes: ["https://www.googleapis.com/auth/spreadsheets"]
});
const spreadsheetId =
    "1VqQX8b8J-RhnGBojmS3b20T0PljZonhS2iXtw9-qMLA";

let googleSheets;

// ===============================
// INITIALIZE GOOGLE SHEETS
// ===============================

async function initGoogleSheets() {

    const client = await auth.getClient();

    googleSheets = google.sheets({
        version: "v4",
        auth: client
    });

    console.log("Google Sheets initialized");

}

// ===============================
// APPEND EXPENSES TO GOOGLE SHEETS
// ===============================

async function appendToSheet(expenses) {

    if (!Array.isArray(expenses)) {
        throw new Error("Expenses must be an array");
    }

    if (expenses.length === 0) {
        throw new Error("No expenses to save");
    }

    const rows = expenses.map(expense => {

        const [
            date,
            category,
            item,
            amount,
            price
        ] = expense;

        return [
            //new Date().toISOString(),//
            date ?? "",
            category ?? "",
            item ?? "",
            amount ?? "",
            price ?? ""
        ];

    });

    await googleSheets.spreadsheets.values.append({
        spreadsheetId,

        range: "Sheet1",

        valueInputOption: "USER_ENTERED",

        insertDataOption: "INSERT_ROWS",

        resource: {
            values: rows
        }
    });

    console.log(
        `Appended ${rows.length} rows to Google Sheets`
    );

}

// ===============================
// CATEGORY ROUTES
// ===============================

app.use(
    "/api/categories",
    categoryRoutes
);

// ===============================
// HOME PAGE
// ===============================

app.get("/", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "..",
            "Public",
            "index.html"
        )
    );

});

// ===============================
// GET ITEMS FROM MYSQL
// ===============================

app.get("/results", (req, res) => {

    db.query(
        "SELECT * FROM items",
        (err, results) => {

            if (err) {

                console.error(
                    "MySQL error:",
                    err
                );

                return res.status(500).json({
                    success: false,
                    error: err.message
                });

            }

            res.json(results);

        }
    );

});

// ===============================
// SAVE EXPENSES
// ===============================

app.post("/results", async (req, res) => {

    try {

        console.log(
            "Received expenses:",
            req.body
        );

        await appendToSheet(req.body);

        res.json({
            success: true,
            message: "Expenses saved successfully"
        });

    } catch (error) {

        console.error(
            "Error saving expenses:",
            error
        );

        res.status(500).json({
            success: false,
            message: "Error saving expenses",
            error: error.message
        });

    }

});

// ===============================
// START SERVER
// ===============================

async function startServer() {

    try {

        await initGoogleSheets();

        app.listen(3000, () => {

            console.log(
                "Server running on http://localhost:3000"
            );

        });

    } catch (error) {

        console.error(
            "Failed to start server:",
            error
        );

    }

}

startServer();