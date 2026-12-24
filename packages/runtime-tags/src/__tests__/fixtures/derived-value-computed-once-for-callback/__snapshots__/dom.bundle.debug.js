// template.marko
const $template = "<button>Rename</button><p><!>: <!> id</p>";
const $walks = " bD%c%l";
let ids = 0;
const createId = (name) => `${name}-${++ids}`;
const $id = /*@__PURE__*/ _const("id");
const $name__OR__id = ($scope) => _text($scope["#text/2"], new Set(["label", "field"].map((part) => $scope.name && $scope.id)).size);
const $name = /*@__PURE__*/ _let("name/3", ($scope) => {
	_text($scope["#text/1"], $scope.name);
	$id($scope, createId($scope.name));
	$name__OR__id($scope);
});
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$name($scope, "b");
}));
function $setup($scope) {
	$name($scope, "a");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
