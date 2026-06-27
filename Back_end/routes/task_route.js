const express = require("express");
const { getAllTask,getbyid,createAtask,deleteAtask,updateAtask ,deleteAllTasks} = require("../controllers/task_controller");
const router = express.Router();

router.get('/',getAllTask);
router.get('/:id',getbyid);
router.post('/',createAtask);
router.delete('/:id',deleteAtask);
router.put('/:id',updateAtask);
router.delete("/",deleteAllTasks);

module.exports = router;