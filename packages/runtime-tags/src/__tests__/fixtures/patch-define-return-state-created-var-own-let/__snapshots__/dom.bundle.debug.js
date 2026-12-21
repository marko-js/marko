// template.marko
const $Thing_content__walks = " D%c%l";
const $Thing_content__template = "<button class=own><!>:<!></button>";
const $template = "<!><!><button class=inc>inc</button>";
const $walks = "b%b b";
const $if_content__value = _var_resume("__tests__/template.marko/var/value#4", ($scope, value) => _text($scope["#text/2"], value));
const $if_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope._;
	$Thing_content__setup($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $if_content__value);
};
const $Thing_content__n = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/n#3", "n/6", ($scope) => _text($scope["#text/1"], $scope._.n));
const $Thing_content__m = /*@__PURE__*/ _fill("__tests__/template.marko/fill/m#6", /*@__PURE__*/ _fill_let("m/3", ($scope) => {
	_text($scope["#text/2"], $scope.m);
	_return($scope, $scope.m);
}));
const $Thing_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$Thing_content__m($scope, +$scope.m + 1);
}));
const $Thing_content__setup = ($scope) => {
	$Thing_content__n($scope);
	$Thing_content__m($scope, 10);
	$Thing_content__setup__script($scope);
};
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#5", /*@__PURE__*/ _fill_let("n/5", $n__closure));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 1);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<span> </span>`)($Thing_content__template), /*@__PURE__*/ ((_w0) => `0${_w0}&D l`)($Thing_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
