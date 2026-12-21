// template.marko
const $template = "<!><!><button class=inc> </button>";
const $walks = "b%b D l";
const $if_content__value = _var_resume("__tests__/template.marko/var/value#4", ($scope, value) => _text($scope["#text/2"], value));
const $if_content__setup__script = _script("__tests__/template.marko/effect#5", ($scope) => _on($scope["#button/3"], "click", function() {
	_var_change($scope["#childScope/0"], 10, "value");
}));
const $if_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope._;
	$Thing_content__setup($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $if_content__value);
	$if_content__setup__script($scope);
};
const $Thing_content__n = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/n#3", "n/7", ($scope) => {
	_return($scope, $scope._.n);
	_return_change($scope, $valueChange($scope));
});
const $Thing_content__setup = $Thing_content__n;
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#6", /*@__PURE__*/ _fill_let("n/6", ($scope) => {
	_text($scope["#text/2"], $scope.n);
	$n__closure($scope);
}));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 1);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", "<span> </span><button class=set>set</button>", "0&D l ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
const $valueChange = ($scope) => function(v) {
	$n($scope._, $scope._.n + v);
};
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
