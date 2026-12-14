// tags/child.marko
const $template$1 = "<div></div>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $input_color__script = _script_patch("__tests__/tags/child.marko_0_input_color#3 input_color", ($scope) => {
	$signalReset($scope, 0);
	console.log("mounted", $scope.input_color);
	onAbort($scope, 0, () => console.log("destroyed", $scope.input_color));
});
const $input_color = /*@__PURE__*/ _const("input_color", ($scope) => {
	_attr_class($scope["#div/0"], $scope.input_color);
	$input_color__script($scope);
});
const $input = ($scope, input) => $input_color($scope, input.color);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", 0, $input);

// template.marko
const $template = "<button>Toggle</button><!><!>";
const $walks = " b%c";
const $if_content__setup = ($scope) => $input_color($scope["#childScope/0"], "red");
const $if = /*@__PURE__*/ _if("#text/1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $if_content__setup);
const $show = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_show#2/fill", "show/2", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	$show($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
