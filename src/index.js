import noVar from "./rules/no-var.js";
import pathChecker from "./rules/fsd-path-checker.js"

export default {
    rules: {
        "no-var": noVar,
        "path-checker": pathChecker
    },
};