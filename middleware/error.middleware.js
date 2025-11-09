const errorMiddleware = (err, req, res, next) => {
    try {
        console.error(err);

        let statusCode = err.statusCode || 500;
        let message = err.message || 'Server Error';

        // CastError: masalah dengan ObjectId / tipe data
        if (err.name === 'CastError') {
            message = `Resource not found - invalid ${err.path}`;
            statusCode = 400;
        }

        // Duplicate key error: unique field duplikat
        if (err.code === 11000) {
            const field = Object.keys(err.keyValue);
            message = `Duplicate value for field: ${field}. Please use a different one.`;
            statusCode = 400;
        }

        // ValidationError: validasi schema gagal
        if (err.name === 'ValidationError') {
            message = Object.values(err.errors)
                .map(val => val.message)
                .join(', ');
            statusCode = 400;
        }

        return res.status(statusCode).json({
            success: false,
            status: statusCode,
            message: message
        });

    } catch (error) {
        console.error('Error in errorMiddleware: ', error);
        return res.status(500).json({
            success: false,
            status: 500,
            message: 'Internal Server Error from middleware'
        });
    }
};

export default errorMiddleware;