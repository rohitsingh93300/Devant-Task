export const isAdmin = (req, res, next)=>{
    try {
        const role = req.headers.role
        if(role !== "admin"){
            return res.status(403).json({
                success:false,
                message:"Admin Only"
            })
        }
        next()
    } catch (error) {
          return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

export const isStaff = (req, res, next)=>{
    try {
        const role = req.headers.role
        if(role !== "staff"){
            return res.status(403).json({
                success:false,
                message:"Staff Only"
            })
        }
        next()
    } catch (error) {
          return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}