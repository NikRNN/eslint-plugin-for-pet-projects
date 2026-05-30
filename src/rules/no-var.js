export default {
    meta: {
        type: "suggestion",
        docs: {
            description: "Disallow using var declarations",
            recommended: true,
        },
        fixable: "code",
        schema: [], 
        messages: {
            unexpectedVar: "Use 'const' or 'let' instead of 'var'.",
        },
    },

    create(context) {
        return {
            VariableDeclaration(node) {
                if (node.kind === "var") {
                    context.report({
                        node,
                        messageId: "unexpectedVar",
                    });
                }
            },
        };
    },
};
