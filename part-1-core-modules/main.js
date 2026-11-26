const path = require("node:path");
const fs = require("node:fs");
const { error } = require("node:console");
const EventEmitter = require("node:events");
const os = require("node:os");
const zlib = require("node:zlib");


//1.
console.log("1. Write a function that logs the current file path and directory.");

function showCurrentAndPath(){
    console.log({
        File: __filename,
        Dir: __dirname
    })
}
showCurrentAndPath();

//2.
console.log("2. Write a function that takes a file path and returns its file name.");

function takePath(input_2) {
    return path.basename(input_2);
}

console.log(takePath("/user/files/report.pdf"));

//3.
console.log("3. Write a function that builds a path from an object");

function createPath(input_3){
return(path.format(input_3))
}
console.log(createPath({ dir: "/folder", name: "app", ext: ".js"}))

//4.
console.log("4. Write a function that returns the file extension from a given file path. ")

function returnFileExt (input_4){
    return (path.extname(input_4))
}
console.log(returnFileExt("/docs/readme.md"))

//5.
console.log("5. Write a function that parses a given path and returns its name and ext.")

function parsesPath (input_5){
    const parsed = path.parse(input_5);
    return {
        Name: parsed.name,
        Ext: parsed.ext
    };
}

console.log(parsesPath("/user/files/report.pdf"))

//6. 
console.log("6. Write a function that checks whether a given path is absolute.")

function checkAbs (input_6){
    return (path.isAbsolute(input_6))
}
console.log(checkAbs("/home/user/file.txt"))

//7.
console.log("7. Write a function that joins multiple segments ");

function joinMltible (input_7,input_7_1,input_7_2){
    return (path.join(input_7,input_7_1,input_7_2));
}
console.log(joinMltible("src", "components", "App.js"))

//8.
console.log("8. Write a function that resolves a relative path to an absolute one.")

function resolvePath (input_8){
    return (path.resolve(input_8))

}
console.log(resolvePath("./index.js"))

//9.
console.log("9. Write a function that joins two paths.")

function joinTwo (path1,path2){
    return(path.join(path1,path2))
}
console.log(joinTwo("/folder1", " folder2/file.txt "));

//10.
console.log("10. Write a function that deletes a file asynchronously. ")

function deleteFile (input_10){
fs.unlink(input_10, (error) => {
    if (error) {
        console.log(error.message);
    } else {
        console.log("File deleted successfully");
    }
});
}

deleteFile(path.join(__dirname, "part-1-coremodules/.Zyad"))

//11.
console.log("11. Write a function that creates a folder synchronously.")

function createFolder (input_11){
    try{
        fs.mkdirSync(input_11,{
            recursive:true
        })
        console.log("Success")

    } catch(error){
        console.log(error.message)
    }
    
}

createFolder(path.join(__dirname,"Q11 Created!"))

//12. 
console.log("12. Create an event emitter that listens for a 'start' event and logs a welcome message. ")

const emitter_12 = new EventEmitter();

emitter_12.on("start", (message)=>{
    console.log(message);
})

emitter_12.emit("start", "Welcome event triggered!");

//13.
console.log("13. Emit a custom 'login' event with a username parameter.")

const emitter_13 = new EventEmitter();

emitter_13.on("login", (name)=>{
    console.log(`User logged in: ${name}`);
})

emitter_13.emit("login","Ahmed")

//14.
console.log("14. Read a file synchronously and log its contents.")

console.log(fs.readFileSync(path.join(__dirname,"readMe.txt"),"utf-8"))

//15. 
console.log("15. Write asynchronously to a file.")
const  pathTowrite = path.join(__dirname , "./async.txt")
fs.writeFile(pathTowrite ,"Async save",(error)=>{
    if(error){
        console.log(error.message)
    }else{
        console.log ("Success!") //will be printed in the last of the code as it is Async
    }
})

//16.
console.log("16. Check if a directory exists. ");
const checPath = path.join(__dirname , "./notes.txt")
console.log(fs.existsSync(checPath));

//17.
console.log("17. Write a function that returns the OS platform and CPU architecture.")

function getOSInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}

console.log(getOSInfo());

//18.
console.log("18. Use a readable stream to read a file in chunks and log each chunk.");

const filePath_18 = path.join(__dirname, "big.txt");

const readStream = fs.createReadStream(filePath_18, {
    encoding: "utf8",
    highWaterMark: 1024
});

readStream.on("data", (chunk) => {
    console.log("Chunk:", chunk);
});

readStream.on("end", () => {
    console.log("File reading completed!");
});

readStream.on("error", (error) => {
    console.log("Error:", error.message);
});


 // 19.
console.log("19. Copy a file using streams.");

const sourcePath_19 = path.join(__dirname, "source.txt");
const destPath_19 = path.join(__dirname, "dest.txt");

const readStream_19 = fs.createReadStream(sourcePath_19);
const writeStream_19 = fs.createWriteStream(destPath_19);

readStream_19.pipe(writeStream_19);


writeStream_19.on("finish", () => {
    console.log("File copied using streams");
});

readStream_19.on("error", (error) => {
    console.log("Read error:", error.message);
});

writeStream_19.on("error", (error) => {
    console.log("Write error:", error.message);
});


// 20.
console.log("20. Compress a file using pipeline.");

const { pipeline } = require("node:stream");

const sourcePath_20 = path.join(__dirname, "data.txt");
const destPath_20 = path.join(__dirname, "data.txt.gz");

const readStream_20 = fs.createReadStream(sourcePath_20);
const gzip_20 = zlib.createGzip();
const writeStream_20 = fs.createWriteStream(destPath_20);

pipeline(
    readStream_20,
    gzip_20,
    writeStream_20,
    (error) => {
        if (error) {
            console.log("Compression failed:", error.message);
        } else {
            console.log("File compressed successfully!");
        }
    }
);
