const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');


router.get('/', async (req, res, next) => {
    try {
        const todos = await Todo.find();
        res.status(200).json({ success: true, count: todos.length, data: todos });
    } catch (err) {
        next(err);
    }
});


router.post('/', async (req, res, next) => {
    try {
        const todo = await Todo.create(req.body);
        res.status(201).json({ success: true, data: todo });
    } catch (err) {
        next(err);
    }
});


router.put('/:id', async (req, res, next) => {
    try {
        let todo = await Todo.findById(req.params.id);

        if (!todo) {
            return res.status(404).json({ success: false, error: 'Todo not found' });
        }

        todo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: todo });
    } catch (err) {
        next(err);
    }
});


router.delete('/:id', async (req, res, next) => {
    try {
        const todo = await Todo.findById(req.params.id);

        if (!todo) {
            return res.status(404).json({ success: false, error: 'Todo not found' });
        }

        await todo.deleteOne();

        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        next(err);
    }
});

module.exports = router;
