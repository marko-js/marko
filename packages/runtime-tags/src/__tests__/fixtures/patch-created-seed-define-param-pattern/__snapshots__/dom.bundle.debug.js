// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_label$1($scope["#childScope/0"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/child.marko
const $template = "<button> </button>";
const $walks = "0& D l";
const $A_content__calc = /*@__PURE__*/ _const("calc", ($scope) => _return($scope, $scope.calc));
const $A_content__$params = ($scope, $params2) => $A_content__$temp($scope, $params2[0]);
const $A_content__$temp = ($scope, $temp) => $A_content__calc($scope, $temp.calc);
const $s = /*@__PURE__*/ _fill("__tests__/tags/child.marko/fill/s#4", /*@__PURE__*/ _fill_let("s/7", ($scope) => $A_content__calc($scope["#childScope/0"], $calc($scope))));
const $setup__script = _script("__tests__/tags/child.marko/effect#2", ($scope) => _on($scope["#button/2"], "click", function() {
	$s($scope, +$scope.s + 1);
	console.log($scope.v());
}));
function $setup($scope) {
	_var($scope, "#childScope/0", $v);
	$s($scope, 0);
	$setup__script($scope);
}
const $v = _var_resume("__tests__/tags/child.marko/var/v#1", /*@__PURE__*/ _const("v"));
const $input_label = ($scope, input_label) => _text($scope["#text/3"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
const $calc = ($scope) => function() {
	return $scope.s + typeof $scope.v;
};
_resumed["__tests__/tags/child.marko/fn/$calc#0"] = $calc;
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template, $walks, $setup, $input);
