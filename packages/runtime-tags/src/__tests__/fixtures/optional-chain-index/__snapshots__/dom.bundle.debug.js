// template.marko
const $template = "<output> </output><button>toggle</button>";
const $walks = "D l b";
const $row = /*@__PURE__*/ _let("row/2", ($scope) => $row_values($scope, $scope.row?.values));
const $row_values__OR__key = /*@__PURE__*/ _or(5, ($scope) => _text($scope["#text/0"], $scope.row_values?.[$scope.key] ?? "none"));
const $row_values = /*@__PURE__*/ _const("row_values", $row_values__OR__key);
const $key = /*@__PURE__*/ _let("key/4", $row_values__OR__key);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$row($scope, $scope.row ? null : { values: { a: 1 } });
}));
function $setup($scope) {
	$row($scope, null);
	$key($scope, "a");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
