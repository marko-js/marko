// template.marko
const $template = "<main><ul></ul><button>+</button></main>";
const $walks = "D b l";
const $for_content__$params = ($scope, item) => _text($scope["#text/0"], item?.n);
const $for = /*@__PURE__*/ _for_of("#ul/0", "<li> </li>", "D ", 0, $for_content__$params);
const $input_keyField__OR__items = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_keyField+items#2", 6, ($scope) => $for($scope, [$scope.items, function(item) {
	return item[$scope.input_keyField];
}]));
const $items = /*@__PURE__*/ _fill("__tests__/template.marko/fill/items#1", /*@__PURE__*/ _fill_let("items/5", $input_keyField__OR__items));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$items($scope, [...$scope.items, {
		n: 3,
		id: "z"
	}]);
}));
function $setup($scope) {
	$items($scope, [{
		n: 1,
		id: "x"
	}, {
		n: 2,
		id: "y"
	}]);
	$setup__script($scope);
}
const $input_keyField = /*@__PURE__*/ _const("input_keyField", $input_keyField__OR__items);
const $input = ($scope, input) => $input_keyField($scope, input.keyField);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
