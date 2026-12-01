const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.resolve(__dirname, '../../uploads/avatars');
fs.mkdirSync(uploadDir, {recursive: true});

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        const userId = req.user && req.user.id ? req.user.id : 'anon';
        cb(null, `user-${userId}-${Date.now()}${ext}`);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/webp'];
    if(allowedMimes.includes(file.mimetype)) {
        return cb(null, true);
    }
    const error = new Error('Apenas imagens JPEG, PNG ou WEBP são permitidas.');
    error.statusCode = 400;
    return cb(error);
};

const uploadAvatar = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024 // 2 MB de tamanho máximo
    }
});

module.exports = uploadAvatar;