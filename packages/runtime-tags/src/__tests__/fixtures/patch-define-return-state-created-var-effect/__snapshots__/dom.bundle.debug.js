// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $if_content__value__script = _script("__tests__/template.marko/effect/value#4", ($scope) => console.log("value", $scope.value));
const $if_content__value = _var_resume("__tests__/template.marko/var/value#3", /*@__PURE__*/ _const("value", $if_content__value__script));
const $if_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope._;
	$Thing_content__setup($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $if_content__value);
};
const $Thing_content__n = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/n#2", "n/7", ($scope) => _return($scope, $scope._.n));
const $Thing_content__setup = $Thing_content__n;
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#5", /*@__PURE__*/ _fill_let("n/6", ($scope) => {
	_text($scope["#text/2"], $scope.n);
	$n__closure($scope);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 1);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", 0, "0&", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
