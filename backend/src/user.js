import express from 'express';
import usermodel from './model/usermodel.js';

const userRouter = express.Router();

userRouter.get('/profile', async (req, res) => {

    try {

        const user = await usermodel.find()
        res.status(200).json(user);


    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }

})

userRouter.get('/profile/:id', async (req, res) => {

    const id = req.params.id;

    try {
        const user = await usermodel.findById(id)
        res.status(200).json(user);


    } catch (error) {
        res.status(500).json({ message: error.message });
    }


})


export default userRouter;

