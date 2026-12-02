const errorHandler = (err,req,res,next) => {

    const statusCode =err.statusCode || 500;

    res.status (statusCode).json({
        success:false,
        messege:err.messege || "Sever error"
    })

}
export default errorHandler