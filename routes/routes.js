const express = require("express")
const router = express.Router()

const {
    getTodo,
    postTodo,
    deleteTodo,
    updateTodo,
    getTitle,
    todoBulk,
    todoPage
} = require("../controllers/controllers")

// GET all todos
router.get('/', getTodo)

// POST a new todo
router.post('/', postTodo)

// DELETE a todo by id
router.delete('/:id', deleteTodo)

// PUT/update a todo by id
router.put('/:id', updateTodo)

//GET by title
router.get('/search',getTitle)

//bulk insertion
router.post('/bulk',todoBulk)

//pagination
router.get('/pagination',todoPage)

module.exports = router
