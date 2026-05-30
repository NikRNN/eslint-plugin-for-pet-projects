import path from "node:path";

export default {
    meta: {
        type: "suggestion",
        docs: {
            description: "Make sure that relative paths are displayed correctly according to the FSD architecture.",
            recommended: true,
        },
        fixable: "code",
        schema: [], 
        messages: {
            unexpectedPath: "В рамках одного слайса FSD пути должны быть относительными!",
        },
    },

    create(context) {
        return {
            ImportDeclaration (node) {
              const importTo = node.source.value //тут из аст дерева будет лежать путь, по которому что-то импортируется (/pages/main/..)
              const fromFileName = context.filename; //тут будет пусть до файла,где нахожусь, где идет проверка путей(D:\Projects\SnowInn...)

                if(shouldBeRelative(fromFileName, importTo)) {
                    context.report({node, messageId: "unexpectedPath"})
                }

              
            },
        };
    },
};

const layers = {
    "entities": "entities",
    "pages": "pages",
    "features": "features",
    "shared": "shared",
    "widgets": "widgets"
} //поля с названиями слоев, чтобы не проверять импорты библиотек, фреймворков и тп

function isPathRelative (path) {
    return path === "." || path.startsWith("./") || path.startsWith("../")
}

function shouldBeRelative (from, to) {
    

    if(isPathRelative(to)) {
        return false
    } //если путь уже относительный, то всё ок, можно дальше проверку не проводить

    const toArray = to.split("/") //превратил в массив путь, по которому импортирую что-то куда-то
    const toLayer = toArray[0] //получаю слой, например, widgets
    const toSlice = toArray[1] //получаю слайс, например, из слоя entities слайс Article

    if(!toLayer || !toSlice || !layers[toLayer]) {
        return false
    }

    const normalizedPath = path.toNamespacedPath(from); //привел путь к файлу, где проверяю, к единообразнию (в разных ОС разные)
    
    const projectFrom = normalizedPath.split("src")[1] //сразу беру весь путь после src
    
    if(!projectFrom) {
        return false
    } //все файлы вне src пропускаются
    const fromArray = projectFrom.split("\\") 
    
    const fromLayer = fromArray[1]
    const fromSlice = fromArray[2]

     if(!fromLayer || !fromSlice || !layers[fromLayer]) {
        return false
    }

    return toLayer === fromLayer && toSlice === fromSlice
}