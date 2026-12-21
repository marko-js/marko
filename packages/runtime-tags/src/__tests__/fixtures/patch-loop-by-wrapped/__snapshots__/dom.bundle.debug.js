// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $for_content__$params = ($scope, item) => _text($scope["#text/0"], item?.id);
const $for = /*@__PURE__*/ _for_of("#text/0", "<li> </li>", "D ", 0, $for_content__$params);
const $input_key__OR__items = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_key+items#2", 6, ($scope) => $for($scope, [$scope.items, $scope.input_key.bind(null)]));
const $items = /*@__PURE__*/ _fill("__tests__/template.marko/fill/items#1", /*@__PURE__*/ _fill_let("items/5", $input_key__OR__items));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$items($scope, [...$scope.items, { id: 2 }]);
}));
function $setup($scope) {
	$items($scope, [{ id: 1 }]);
	$setup__script($scope);
}
const $input_key = /*@__PURE__*/ _const("input_key", $input_key__OR__items);
const $input = ($scope, input) => $input_key($scope, input.key);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
