import db from "../model/db.js";
import bcrypt from "bcrypt";

const changeUsernameAndPassword = (req, res) => {
    const { oldPassword, newPassword } = req.body;
    const id = req.user.id;

    const sql = "SELECT * FROM user WHERE id = ?";

    db.query(sql, [id], (err, results) => {
        if (err) return res.status(500).json({ error: err });

        const user = results[0];

        const isOldPasswordMatch = bcrypt.compareSync(
            oldPassword,
            user.password
        );

        if (!isOldPasswordMatch)
            return res
                .status(401)
                .json({ message: "Old Password is incorrect!" });

        const hash = bcrypt.hashSync(newPassword, 10);

        const sql = "UPDATE user SET password = ?";

        db.query(sql, [hash], (err, result) => {
            if (err) return res.status(500).json({ error: err });
            res.json({ message: "Password Updated!" });
        });
    });
};

export { changeUsernameAndPassword };
