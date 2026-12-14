// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $if_content2__x = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => _text($scope["#text/4"], $scope._.x), "__tests__/template.marko_3_x#1:4/setup");
const $if_content2__setup = ($scope) => {
	$if_content2__x._($scope);
	$scope["#childScope/0"]._ = $scope._._;
	$Thing_content__setup($scope["#childScope/0"]);
	$scope["#childScope/2"]._ = $scope._._;
	$Thing_content__setup($scope["#childScope/2"]);
	_var($scope, "#childScope/0", $if_content2__y);
	_var($scope, "#childScope/2", $if_content2__z);
};
const $if_content2__y = _var_resume("__tests__/template.marko_3_y#7/var", ($scope, y) => _text($scope["#text/5"], y));
const $if_content2__z = _var_resume("__tests__/template.marko_3_z#8/var", ($scope, z) => _text($scope["#text/6"], z));
const $Thing_content__n = /*@__PURE__*/ _closure_get("n/9", ($scope) => _return($scope, $scope._.n), "__tests__/template.marko_2_n#0:7/subscribe");
const $Thing_content__setup = $Thing_content__n;
const $if_content__if = /*@__PURE__*/ _if("#text/2", "<span class=in><!>:<!>:<!></span>", "0&0&D%c%c%", $if_content2__setup);
const $if_content__input_b = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__if($scope, $scope._.input_b ? 0 : 1), "__tests__/template.marko_1_input_b#0:6/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_b._($scope);
	$scope["#childScope/0"]._ = $scope._;
	$Thing_content__setup($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $if_content__x);
};
const $if_content__x = _var_resume("__tests__/template.marko_1_x#4/var", /*@__PURE__*/ _const("x", ($scope) => {
	_text($scope["#text/3"], $scope.x);
	$if_content2__x($scope);
}));
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_n#7/fill", "n/7", ($scope) => {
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
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><span class=out> </span>", "0&b%bD ", $if_content__setup);
const $input_a = ($scope, input_a) => $if($scope, input_a ? 0 : 1);
const $input = ($scope, input) => {
	$input_a($scope, input.a);
	$input_b($scope, input.b);
};
const $input_b = /*@__PURE__*/ _const("input_b", $if_content__input_b);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
