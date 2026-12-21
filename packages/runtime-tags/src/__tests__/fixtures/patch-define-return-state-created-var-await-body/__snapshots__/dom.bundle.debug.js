// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $await_content__value = _var_resume("__tests__/template.marko/var/value#3", ($scope, value) => _text($scope["#text/3"], value));
const $await_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope._._;
	$Thing_content__setup($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $await_content__value);
};
const $await_content__$params = ($scope, v) => _text($scope["#text/2"], v);
const $Thing_content__n = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/n#2", "n/9", ($scope) => _return($scope, $scope._.n));
const $Thing_content__setup = $Thing_content__n;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span><!>:<!></span>", "0&D%c%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__input_promise = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_promise#6", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_promise)));
const $if_content__setup = ($scope) => {
	$if_content__input_promise._($scope);
	$await_content($scope);
};
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#4", /*@__PURE__*/ _fill_let("n/7", ($scope) => {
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
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_promise($scope, input.promise);
};
const $input_promise = /*@__PURE__*/ _const("input_promise", $if_content__input_promise);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
