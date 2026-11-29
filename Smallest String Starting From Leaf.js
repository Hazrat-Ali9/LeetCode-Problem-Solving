var smallestFromLeaf = function(root) {
    let result = "";

    function dfs(node, path) {
        if (!node) return;

        const char = String.fromCharCode(node.val + 97);
        path = char + path;
        if (!node.left && !node.right) {
            if (result === "" || path < result) {
                result = path;
            }
            return;
        }

        dfs(node.left, path);
        dfs(node.right, path);
    }

    dfs(root, "");

    return result;
};

