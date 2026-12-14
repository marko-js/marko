// template.marko
const $Outer_content__walks = "0&D l";
const $Outer_content__template = "<span> </span>";
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $if_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope._;
	$Outer_content__setup($scope["#childScope/0"]);
};
const $Outer_content__value = _var_resume("__tests__/template.marko_2_value#3/var", ($scope, value) => _text($scope["#text/2"], value));
const $Outer_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope._;
	$Thing_content__setup($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $Outer_content__value);
};
const $Thing_content__n = /*@__PURE__*/ _closure_get("n/7", ($scope) => _return($scope, $scope._.n), "__tests__/template.marko_1_n#0:6/subscribe");
const $Thing_content__setup = $Thing_content__n;
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_n#6/fill", "n/6", ($scope) => {
	_text($scope["#text/2"], $scope.n);
	$n__closure($scope);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 1);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", $Outer_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Outer_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
