
const getTasks = (req, res) => {
    res.json({
        tasks: []
    });
};

const addTask = (req, res) => {
    res.json({
        message: "Task Added Successfully"
    });
};

module.exports = {
    getTasks,
    addTask
};
