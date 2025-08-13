import db from "../model/db.js";

const saveNewUser = (req, res) => {
    const { name, fName, email, age, jobTitle } = req.body;
    const userId = req.user.id;

    const sql = "SELECT * FROM saved_user WHERE email = ?";

    db.query(sql, [email], (err, results) => {
        if (err) return res.status(500).json({ error: err });

        const user = results[0];

        if (user)
            return res.status(401).json({ message: "Email already exsited!" });

        const sql =
            "INSERT INTO saved_user (name, fName, email, age, jobTitle, user_id) VALUES(?,?,?,?,?,?)";

        db.query(
            sql,
            [name, fName, email, age, jobTitle, userId],
            (err, result) => {
                if (err) return res.status(500).json({ error: err });
                res.json({ message: "New Uer Saved!" });
            }
        );
    });
};

const getAllSavedUsers = (req, res) => {
    const userId = req.user.id;

    const sql = "SELECT * FROM saved_user WHERE user_id = ?";

    db.query(sql, [userId], (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ results });
    });
};

const deleteUser = (req, res) => {
    const id = req.params.id;

    const sql = "DELETE FROM saved_user WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "User deleted!" });
    });
};

const getSingleUser = (req, res) => {
    const id = req.params.id;

    const sql = "SELECT * FROM saved_user WHERE id = ?";

    db.query(sql, [id], (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results[0]);
    });
};

const updateUser = (req, res) => {
    const { name, fName, email, age, jobTitle } = req.body;
    const id = parseInt(req.params.id, 10);

    const sql =
        "UPDATE saved_user SET name = ?, fName = ?, email = ?, age = ?, jobTitle = ? WHERE id = ?";

    db.query(sql, [name, fName, email, age, jobTitle, id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ message: "User updated!" });
    });
};

export { saveNewUser, getAllSavedUsers, deleteUser, getSingleUser, updateUser };
