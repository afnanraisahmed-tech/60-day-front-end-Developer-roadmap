
        // =====================================
        // DAY 8: VARIABLES AND DATA TYPES
        // =====================================

        // const: value cannot be reassigned
        const studentName = "AFNAN AHMED";

        // let: value can be changed
        let age = 20;
        age = 21;

        // Different data types
        const city = "New York";
        const price = 500;
        const isStudent = true;
        const result = null;
        let score;

        // Console output
        console.log("Student:", studentName);
        console.log("Age:", age);
        console.log("City:", city);
        console.log("Price:", price);
        console.log("Boolean:", isStudent);
        console.log("Null:", result);
        console.log("Undefined:", score);

        console.log("City type:", typeof city);
        console.log("Price type:", typeof price);
        console.log("Student type:", typeof isStudent);


        // =====================================
        // DAY 8: SHOPPING BILL
        // =====================================

        function calculateBill() {

            const shirt = 1500;
            const shoes = 3000;
            const cap = 500;

            const total = shirt + shoes + cap;

            const discount = total * 0.10;

            const finalBill = total - discount;

            console.log("Shirt:", shirt);
            console.log("Shoes:", shoes);
            console.log("Cap:", cap);
            console.log("Shopping Total:", total);
            console.log("Discount:", discount);
            console.log("Final Bill:", finalBill);
        }


        // =====================================
        // DAY 8: CELSIUS TO FAHRENHEIT
        // =====================================

        function convertTemperature() {

            const celsius = 25;

            const fahrenheit = (celsius * 9 / 5) + 32;

            console.log("Celsius:", celsius);
            console.log("Fahrenheit:", fahrenheit);
        }


        // =====================================
        // DAY 8: COMPARISON OPERATORS
        // =====================================

        function compareNumbers() {

            const num1 = 50;
            const num2 = 30;

            let message;

            if (num1 > num2) {

                message = num1 + " is greater than " + num2;

            } else if (num1 < num2) {

                message = num2 + " is greater than " + num1;

            } else {

                message = "Both numbers are equal";

            }

            console.log("Comparison:", message);
        }


        // =====================================
        // DAY 8: TYPE CONVERSION
        // =====================================

        function convertType() {

            const originalValue = "500";

            const convertedValue = Number(originalValue);

            console.log("Original Value:", originalValue);
            console.log("Original Type:", typeof originalValue);
            console.log("Converted Value:", convertedValue);
            console.log("Converted Type:", typeof convertedValue);
        }


        // =====================================
        // DAY 8: == VS ===
        // =====================================

        const a = 5;
        const b = "5";

        console.log("Using == :", a == b);
        console.log("Using === :", a === b);


        // =====================================
        // DAY 8: ARITHMETIC OPERATORS
        // =====================================

        const x = 10;
        const y = 3;

        console.log("Addition:", x + y);
        console.log("Subtraction:", x - y);
        console.log("Multiplication:", x * y);
        console.log("Division:", x / y);
        console.log("Remainder:", x % y);
        console.log("Power:", x ** y);


        // =====================================
        // INITIAL EXECUTION
        // =====================================

        calculateBill();
        convertTemperature();
        compareNumbers();
        convertType();


        // =====================================
        // DISPLAY SOURCE CODE IN EDITOR
        // =====================================

        const sourceCode = document.querySelector("script").textContent
            .split("// =====================================\n// DISPLAY SOURCE CODE IN EDITOR")[0]
            .trim();

        const escapedCode = sourceCode
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

        const highlightedCode = escapedCode.replace(
            /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(const|let|var|function|if|else|return|true|false|null|undefined|typeof)\b|\b(\d+(?:\.\d+)?)\b|\b(console|Number|String)\b/gm,
            (match, comment, string, keyword, number, func) => {

                if (comment) return `<span class="comment">${comment}</span>`;

                if (string) return `<span class="string">${string}</span>`;

                if (keyword) return `<span class="keyword">${keyword}</span>`;

                if (number) return `<span class="number">${number}</span>`;

                if (func) return `<span class="function">${func}</span>`;

                return match;
            }
        );

        document.getElementById("codeDisplay").innerHTML = highlightedCode;
