// template.marko
const $template = "<p> </p><p> </p><button>+</button>";
const $walks = "D lD l b";
const $qty__OR__price = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/qty+price#2", 9, ($scope) => _text($scope["#text/1"], $scope.price * $scope.qty));
const $qty = /*@__PURE__*/ _fill("__tests__/template.marko/fill/qty#1", /*@__PURE__*/ _fill_let("qty/7", $qty__OR__price));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$qty($scope, +$scope.qty + 1);
}));
function $setup($scope) {
	$qty($scope, 1);
	$setup__script($scope);
}
const $price = /*@__PURE__*/ _const("price", $qty__OR__price);
const $price__OR__tax = ($scope) => _text($scope["#text/0"], $scope.price + $scope.input_item_price * .1);
const $input_item_price = /*@__PURE__*/ _const("input_item_price", ($scope) => {
	$price($scope, $scope.input_item_price);
	$price__OR__tax($scope);
});
const $input = ($scope, input) => $input_item($scope, input.item);
const $input_item = ($scope, input_item) => $input_item_price($scope, input_item?.price);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
