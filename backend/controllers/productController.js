import { Product } from "../models/productModel.js"


export const createProduct = async(req, res)=>{
    try {
       const product = await Product.create(req.body)
        return res.status(200).json({
            success:true,
            message:"Product created successfully",
            product
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

export const viewAllProduct = async(_, res)=>{
    try {
       const products = await Product.find({})
       return res.status(200).json({
        success:true,
        message:"Product fetched",
        products
       })
    } catch (error) {
          return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

export const deleteProduct = async(req, res)=>{
    try {
        const {productId} = req.params
         await Product.findByIdAndDelete(productId)
         return res.status(200).json({
            success:true,
            message:"Product deleted successfully"
         })
    } catch (error) {
          return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

export const updateProduct = async(req, res)=>{
    try {
        const {productId} = req.params
        const updatedProduct = await Product.findByIdAndUpdate(productId, req.body, {new:true})
        return res.status(200).json({
            success:true,
            message:"Product Updated successfully",
            product:updatedProduct
        })
    } catch (error) {
          return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


export const stockUpdateStaffOnly = async(req, res)=>{
    try {
        const {productId} = req.params;
        const product = await Product.findById(productId)
        product.stock = req.body.stock
        product.save()
        return res.status(200).json({
            success:true,
            message:"Stock updated successfully"
        })
    } catch (error) {
          return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}