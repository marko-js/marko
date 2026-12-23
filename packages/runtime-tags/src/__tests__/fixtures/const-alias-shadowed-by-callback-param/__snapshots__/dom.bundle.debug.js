// template.marko
const $template = "<button>Reverse</button><!><!>";
const $walks = " b%c";
const sizes = [{
	id: 1,
	label: "Small"
}, {
	id: 2,
	label: "Large"
}];
const $for_content__$params = ($scope, $item) => _text($scope["#text/0"], sizes.find((item) => item.id === $item.size)?.label);
const $for = /*@__PURE__*/ _for_of("#text/1", "<p> </p>", "D ", 0, $for_content__$params);
const $items = /*@__PURE__*/ _let("items/5", ($scope) => $for($scope, [$scope.items, "name"]));
const $input_items = $items;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$items($scope, $scope.items.toReversed());
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
