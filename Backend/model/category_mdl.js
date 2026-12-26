import db from "../db.js";

export const fetchCategories = async ()=> {
    const [rows] = await db.query("SELECT * FROM categories ORDER BY category_name ASC");
    return rows;
};

/* parameter yang di ukur adalah id, kemudian dikirim ke controller, */
export const fetchCategoryById = async (id)=> {
    const [rows] = await db.query("SELECT * FROM categories WHERE id = ?", [id]);
    return rows[0];
};