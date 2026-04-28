import multer from 'multer';
import url from 'url';

export const storage =
    multer.diskStorage(
        {
            destination: (req, file, cb) => {
                console.log("uploads")
                const myurl = url.parse(req.url);
                cb(null, `uploads${myurl.pathname}/`)
            },
            filename: (req, file, cb) => {
                cb(null, `${req.body.person ? req.body.person : ''}-${Date.now()}-${file.originalname}`)
            }
        })
