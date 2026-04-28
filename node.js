const http = require("http");
const fs = require("fs");
const qs = require("querystring");

http.createServer((req, res) => {

    if (req.method == "GET") {
        fs.readFile("index.html", (e, data) => {
            res.write(data);
            res.end();
        });
    }

    if (req.method == "POST") {
        let body = "";

        req.on("data", chunk => body += chunk);

        req.on("end", () => {

            let data = qs.parse(body);

            let name = data.name;
            let pw = data.pw;
            let id = data.IDnumber;

            // simple validation
            let ok = true;

            if (!name || /^\d+$/.test(name)) ok = false;
            if (pw.length < 10 || !/\d/.test(pw)) ok = false;
            if (!/^\d{12}$/.test(id.replace(/-/g, ""))) ok = false;

            let msg = ok 
                ? "<h1 style='color:green'>Successful!</h1>"
                : "<h1 style='color:red'>Access Denied!! Invalid Data</h1>";

            let stars = "*".repeat(pw.length);
            let cleanID = id.replace(/[-.]/g, "");

            let out = `<p>${name}, ${stars}, ${cleanID}</p>`;

            fs.writeFileSync("accessresults.txt", out);

            res.write(msg + out);
            res.end();
        });
    }

}).listen(9983);