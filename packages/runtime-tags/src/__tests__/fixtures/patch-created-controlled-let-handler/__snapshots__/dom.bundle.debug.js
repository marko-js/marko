// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__field = /*@__PURE__*/ _let_change("field/4", ($scope) => _text($scope["#text/1"], $scope.field));
const $if_content__quantity = _let("quantity/3", ($scope) => {
	_text($scope["#text/2"], $scope.quantity);
	$if_content__field($scope, $scope.quantity, $valueChange($scope));
});
const $if_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__field($scope, +$scope.field + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__quantity($scope, 1);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<button> </button><output> </output>", " D lD ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
const $valueChange = ($scope) => function(next) {
	$if_content__quantity($scope, Math.min(next, 2));
};
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
