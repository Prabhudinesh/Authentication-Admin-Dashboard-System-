* Error middleware is used to handle all errors in one place (centralized handling).
* It is defined with four parameters (err, req, res, next), which tells Express that it is an error middleware.
* Normal flow: Request → Routes → Response.
* Error flow (very important): Request → Routes → next(error) → errorMiddleware → Response.
* Errors are sent using next(error).
* Error middleware sends the final response using res.status().json().
* Always place error middleware at the end using app.use(errorMiddleware);
* Do not use next() after sending a response.
* Acts as a final checkpoint where all errors are handled.


/// Admin dashboard wala logic

// sir ichina work..ikkada sir em chepparu ante 
// manam first 1. route ,2.controller then server lo app.use lo aaa path add cheyyali anthe.