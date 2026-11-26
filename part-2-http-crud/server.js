
const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");

const filePath = path.join(__dirname, "users.json");

const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "application/json");

    // Question 1: Add User
    if (req.method === "POST" && req.url === "/user") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", async () => {
            try {
                const newUser = JSON.parse(body);

                if (
                    typeof newUser.name !== "string" ||
                    !newUser.name.trim() ||
                    !Number.isInteger(newUser.age) ||
                    newUser.age < 0 ||
                    typeof newUser.email !== "string" ||
                    !newUser.email.trim()
                ) {
                    res.statusCode = 400;

                    return res.end(JSON.stringify({
                        message: "Invalid user data."
                    }));
                }

                const data = await fs.readFile(filePath, "utf8");
                const users = JSON.parse(data);

                let emailExists = false;
                let maxId = 0;

                for (const id in users) {
                    if (users[id].email === newUser.email) {
                        emailExists = true;
                    }

                    if (Number(id) > maxId) {
                        maxId = Number(id);
                    }
                }

                if (emailExists) {
                    res.statusCode = 409;

                    return res.end(JSON.stringify({
                        message: "Email already exists."
                    }));
                }

                const newId = maxId + 1;

                users[newId] = {
                    id: newId,
                    name: newUser.name,
                    age: newUser.age,
                    email: newUser.email
                };

                await fs.writeFile(
                    filePath,
                    JSON.stringify(users, null, 2)
                );

                res.statusCode = 201;

                res.end(JSON.stringify({
                    message: "User added successfully."
                }));

            } catch (error) {
                if (error instanceof SyntaxError) {
                    res.statusCode = 400;

                    return res.end(JSON.stringify({
                        message: "Invalid JSON."
                    }));
                }

                console.log(error.message);
                res.statusCode = 500;

                res.end(JSON.stringify({
                    message: "Internal server error."
                }));
            }
        });

    // Question 2: Update User
    } else if (req.method === "PATCH" && /^\/user\/\d+$/.test(req.url)) {

        const userId = req.url.split("/")[2];

        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", async () => {
            try {
                const updatedData = JSON.parse(body);

                const data = await fs.readFile(filePath, "utf8");
                const users = JSON.parse(data);

                if (!users[userId]) {
                    res.statusCode = 404;

                    return res.end(JSON.stringify({
                        message: "User ID not found."
                    }));
                }

                if (
                    (updatedData.name !== undefined &&
                        (typeof updatedData.name !== "string" || !updatedData.name.trim())) ||
                    (updatedData.age !== undefined &&
                        (!Number.isInteger(updatedData.age) || updatedData.age < 0)) ||
                    (updatedData.email !== undefined &&
                        (typeof updatedData.email !== "string" || !updatedData.email.trim()))
                ) {
                    res.statusCode = 400;

                    return res.end(JSON.stringify({
                        message: "Invalid user data."
                    }));
                }

                if (updatedData.email !== undefined) {
                    for (const id in users) {
                        if (
                            id !== userId &&
                            users[id].email === updatedData.email
                        ) {
                            res.statusCode = 409;

                            return res.end(JSON.stringify({
                                message: "Email already exists."
                            }));
                        }
                    }
                }

                if (updatedData.name !== undefined) {
                    users[userId].name = updatedData.name;
                }

                if (updatedData.age !== undefined) {
                    users[userId].age = updatedData.age;
                }

                if (updatedData.email !== undefined) {
                    users[userId].email = updatedData.email;
                }

                await fs.writeFile(
                    filePath,
                    JSON.stringify(users, null, 2)
                );

                res.end(JSON.stringify({
                    message: "User updated successfully."
                }));

            } catch (error) {
                if (error instanceof SyntaxError) {
                    res.statusCode = 400;

                    return res.end(JSON.stringify({
                        message: "Invalid JSON."
                    }));
                }

                console.log(error.message);
                res.statusCode = 500;

                res.end(JSON.stringify({
                    message: "Internal server error."
                }));
            }
        });

    // Question 3: Delete User
    } else if (req.method === "DELETE" && /^\/user\/\d+$/.test(req.url)) {

        const userId = req.url.split("/")[2];

        (async () => {
            try {
                const data = await fs.readFile(filePath, "utf8");
                const users = JSON.parse(data);

                if (!users[userId]) {
                    res.statusCode = 404;

                    return res.end(JSON.stringify({
                        message: "User ID not found."
                    }));
                }

                delete users[userId];

                await fs.writeFile(
                    filePath,
                    JSON.stringify(users, null, 2)
                );

                res.end(JSON.stringify({
                    message: "User deleted successfully."
                }));

            } catch (error) {
                console.log(error.message);
                res.statusCode = 500;

                res.end(JSON.stringify({
                    message: "Internal server error."
                }));
            }
        })();


    // Question 4: Get All Users
    } else if (req.method === "GET" && req.url === "/user") {

        (async () => {
            try {
                const data = await fs.readFile(filePath, "utf8");
                const users = JSON.parse(data);

                res.end(JSON.stringify(users));

            } catch (error) {
                console.log(error.message);

                res.statusCode = 500;
                res.end(JSON.stringify({
                    message: "Internal server error."
                }));
            }
        })();


    // Question 5: Get User By ID
    } else if (req.method === "GET" && /^\/user\/\d+$/.test(req.url)) {

        const userId = req.url.split("/")[2];

        (async () => {
            try {
                const data = await fs.readFile(filePath, "utf8");
                const users = JSON.parse(data);

                if (!users[userId]) {
                    res.statusCode = 404;

                    return res.end(JSON.stringify({
                        message: "User ID not found."
                    }));
                }

                res.end(JSON.stringify(users[userId]));

            } catch (error) {
                console.log(error.message);

                res.statusCode = 500;

                res.end(JSON.stringify({
                    message: "Internal server error."
                }));
            }
        })();



    // Route Not Found
    } else {
        res.statusCode = 404;

        res.end(JSON.stringify({
            message: "Route not found"
        }));
    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
