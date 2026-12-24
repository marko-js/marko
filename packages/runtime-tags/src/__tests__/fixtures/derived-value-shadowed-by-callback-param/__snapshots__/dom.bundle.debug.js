// template.marko
const $template = "<button>Reverse</button><!><!>";
const $walks = " b%c";
const sizes = ["S", "M"];
const $for_content__price = ($scope, price) => _text($scope["#text/0"], sizes.map((item) => item + " " + price).join(", "));
const $for_content__$params = ($scope, item) => $for_content__price($scope, "$" + item?.price);
const $for = /*@__PURE__*/ _for_of("#text/1", "<p> </p>", "D ", 0, $for_content__$params);
const $items = /*@__PURE__*/ _let("items/5", ($scope) => $for($scope, [$scope.items, "name"]));
const $input_items = $items;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$items($scope, $scope.items.toReversed());
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_items($scope, input.items);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
