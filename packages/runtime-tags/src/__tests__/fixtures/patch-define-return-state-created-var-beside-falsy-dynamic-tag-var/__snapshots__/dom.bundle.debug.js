// template.marko
const $template = "<!><!><button class=n><!>:<!></button>";
const $walks = "b%b D%c%l";
_dynamic_tag_var_resume("#text/2");
const $Thing_content__n = /*@__PURE__*/ _closure_get("n/11", ($scope) => _return($scope, $scope._.n), "__tests__/template.marko_2_n#0:8/subscribe");
const $Thing_content__setup = $Thing_content__n;
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/2", 0, ($_) => $if_content__el);
const $if_content__input_tag = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_tag), "__tests__/template.marko_1_input_tag#0:7/setup");
const $if_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _on($scope["#button/5"], "click", function() {
	$clicks($scope._, $scope._.clicks + ($scope.el ? 1 : -1));
}));
const $if_content__setup = ($scope) => {
	$if_content__input_tag._($scope);
	$scope["#childScope/0"]._ = $scope._;
	$Thing_content__setup($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $if_content__a);
	$if_content__setup__script($scope);
};
const $if_content__a = _var_resume("__tests__/template.marko_1_a#6/var", ($scope, a) => _text($scope["#text/4"], a));
const $if_content__el = _fill_var_resume("__tests__/template.marko_1_el#7/var", /*@__PURE__*/ _const("el"));
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_n#8/fill", "n/8", ($scope) => {
	_text($scope["#text/2"], $scope.n);
	$n__closure($scope);
});
const $clicks = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_clicks#9/fill", "clicks/9", ($scope) => _text($scope["#text/3"], $scope.clicks));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 1);
	$clicks($scope, 0);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><p> </p><button class=c>c</button>", "0&b1bD l ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_tag($scope, input.tag);
};
const $input_tag = /*@__PURE__*/ _const("input_tag", $if_content__input_tag);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
