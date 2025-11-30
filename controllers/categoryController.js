import categoryModel from "../models/categoryModel.js"
import slugify from "slugify"
export const categoryController = async (req, res) => {
    try {
        const { name } = req.body
        if (!name) {
            return res.status(400).send({
                message: "Name is required"
            })
        }
        const exitCategory = await categoryModel.findOne({ name })
        if (exitCategory) {
            return res.status(409).send({ success: true, message: "Catogory is already exit" })
        }

        const category = await categoryModel.create({
            name,
            slug: slugify(name)
        });
        res
            .status(201)
            .send({ success: true, message: "New Category created successfully", category });
    }


    catch (e) {
        console.log("Full error:", e)
        res.status(500).send({
            success: false,
            error: e.message,
            message: "Error in category"
        })
    }
}

export const updateCategoryController = async (req, res) => {

    try {
        const { name } = req.body;
        const { id } = req.params;
        console.log(id)
        const category = await categoryModel.findByIdAndUpdate(id, { name, slug: slugify(name) }, { new: true })
        res.status(200).send({ success: true, message: 'Updated Category Successfullly', category })
    }
    catch (e) {
        console.log("Full error:", e)
        res.status(500).send({
            success: false,
            error: e.message,
            message: "Error in  Upadate category"
        })
    }
}


export const getCategoryController = async (req, res) => {
    try {
        const category = await categoryModel.find({})
        res.status(200).send({ success: true, message: "Get all Category", category })
    }
    catch (e) {
        console.log("Full error:", e)
        res.status(500).send({
            success: false,
            e,
            message: "Error in  getting category"
        })
    }
}

export const getSingleCategoryController = async (req, res) => {
    try {
        console.log({ slug: req.params })
        const category = await categoryModel.findOne({ slug: req.params, slug })
        res.status(200).send({ success: true, message: "Get single Category", category })
    }
    catch (e) {
        console.log("Full error:", e)
        res.status(500).send({
            success: false,
            e,
            message: "Error in  getting  Single category"
        })
    }
}

export const deleteCategoryController = async (req, res) => {
    try {
        const { id } = req.params
        const deletedCategory = await categoryModel.findByIdAndDelete(id);
        res.status(200).send({ success: true, message: "Delete Category", })
    }
    catch (e) {
        console.log("Full error:", e)
        res.status(500).send({
            success: false,
            e,
            message: "Error in  Delete category"
        })
    }
}