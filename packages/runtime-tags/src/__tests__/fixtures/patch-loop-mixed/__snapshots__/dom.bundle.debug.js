// template.marko
const $template = "<main><ul></ul><button>+</button></main>";
const $walks = "D b l";
const $for_content__$params = ($scope, entry) => _text($scope["#text/0"], entry);
const $for = /*@__PURE__*/ _for_of_unkeyed("#ul/0", "<li> </li>", "D ", 0, $for_content__$params);
const $input_first__OR__items = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_first+items#2", 6, ($scope) => $for($scope, [[$scope.input_first, ...$scope.items]]));
const $items = /*@__PURE__*/ _fill("__tests__/template.marko/fill/items#1", /*@__PURE__*/ _fill_let("items/5", $input_first__OR__items));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$items($scope, [...$scope.items, "b"]);
}));
function $setup($scope) {
	$items($scope, ["a"]);
	$setup__script($scope);
}
const $input_first = /*@__PURE__*/ _const("input_first", $input_first__OR__items);
const $input = ($scope, input) => $input_first($scope, input.first);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
