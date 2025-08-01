const todoSchema = require('../models/models')

// GET All Todos
const getTodo = async (req, res) => {
    try {
        const data = await todoSchema.find()
        res.status(200).json(data)
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch data", error })
    }
}

// POST a New Todo
const postTodo = async (req, res) => {
    try {
        const newData = req.body
        const addData = await todoSchema.create(newData)
        res.status(200).json({ message: "New data added successfully", addData })
    } catch (error) {
        res.status(400).json({ message: 'Error from server', error })
    }
}

// DELETE a Todo by ID
const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params
        const delData = await todoSchema.findByIdAndDelete(id)

        if (!delData) {
            return res.status(404).json({ message: 'Data not found' })
        }
        res.status(200).json({ message: 'Data deleted successfully', delData })
    } catch (error) {
        res.status(400).json({ message: 'Failed to delete data', error })
    }
}

// PUT/Update a Todo by ID
const updateTodo = async (req, res) => {
    const id = req.params.id
    try {
        const updData = await todoSchema.findByIdAndUpdate(id, req.body, {
            new: true,
            runValidators: true
        })

        if (!updData) {
            return res.status(400).json({ message: "Data ID not found" })
        }
        res.status(200).json({ message: "Data updated successfully", updData })
    } catch (error) {
        res.status(400).json({ message: "Failed to update data", error })
    }
}

//get by todo title
const getTitle = async (req, res) => {

    const { title } = req.query
    const query = {}

    if (title) {
        query.title = new RegExp(title, 'i')
    }

    try {
        const reqTitle = await todoSchema.find(query)
        res.status(200).json({ message: 'title get successfully', reqTitle })

    } catch (error) {
        res.status(404).json({ message: "title not exits" })
    }
}

//bulk insertion
const todoBulk = async (req, res) => {

    try {
        const bulkData = req.body
        const bulkInsert = await todoSchema.insertMany(bulkData)
        res.status(200).json({ message: 'bulk inserton succesfully',bulkInsert })
    } catch (error) {
        res.status(400).json({ error: 'error in bulk insertion' })
    }

}

//pagination
const todoPage = async (req,res)=>{

    try{
        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 2
        const pagedStudent = await todoSchema
        .find()
        .limit(limit*1)
        .skip((page - 1) * limit)
        res.status(200).json({message : 'data paged successfully', pagedStudent})
        
    }catch(error){
        res.status(400).json({error : 'error occurs in paging'})
        

    }


}

module.exports = {
    getTodo,
    postTodo,
    deleteTodo,
    updateTodo,
    getTitle,
    todoBulk,
    todoPage
}
