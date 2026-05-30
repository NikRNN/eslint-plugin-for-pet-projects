import { RuleTester } from "eslint";
import noVar from "../src/rules/no-var.js";

const ruleTester = new RuleTester({
    languageOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
    },
});

ruleTester.run("no-var", noVar, {
    valid: [
        "const x = 1;",
        "let y = 2;",
    ],
    invalid: [
        {
            code: "var z = 3;",
            errors: [{ messageId: "unexpectedVar" }],
        },
        {
            code: "var a = 1, b = 2;",
            errors: [{ messageId: "unexpectedVar" }],
        },
    ],
});

console.log("All tests passed!");