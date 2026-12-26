import {fetchCategories, fetchCategoryById} from "../model/category_mdl.js";  

export const getCategories = async (req, res) => {
    try{
        const data = await fetchCategories();
        res.json(data);
    }catch(error){
        res.status(500).json({error: error.message});

    }
};

/*di sini dia nunggu request yaitu parameter id yang didefininisikan di model
dia import function dari model tadi kemudian hasilnya ada dalam try catch block
hasil tsb diexport sebagai const getCategoryById */
export const getCategoryById = async (req, res) => {
    try{
        const data = await fetchCategoryById(req.params.id);
        res.json(data);
    }catch(error){
        res.status(500).json({error: error.message});
    }
};