// tags/card.marko
const $Row_content__walks = "D l";
const $Row_content__template = "<p> </p>";
const $template$1 = $Row_content__template;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Row_content__walks);
const $Row_content__text = _let("text/5", ($scope) => _text($scope["#text/0"], $scope.text));
const $Row_content__input_prefix__OR__label = /*@__PURE__*/ _or_setup("__tests__/tags/card.marko/setup/input_prefix+label#2", 4, ($scope) => $Row_content__text($scope, `${$scope._.input_prefix} ${$scope.label}`));
const $Row_content__input_prefix = /*@__PURE__*/ _closure_get_setup("__tests__/tags/card.marko/subscribe/input_prefix#1", "input_prefix/5", $Row_content__input_prefix__OR__label);
const $Row_content__setup = $Row_content__input_prefix;
const $Row_content__label = /*@__PURE__*/ _const("label", $Row_content__input_prefix__OR__label);
const $Row_content__$params = ($scope, $params2) => $Row_content__$temp($scope, $params2[0]);
const $Row_content__$temp = ($scope, $temp) => $Row_content__label($scope, $temp.label);
function $setup$1($scope) {
	$scope["#childScope/0"]._ = $scope;
	$Row_content__setup($scope["#childScope/0"]);
}
const $input_first = ($scope, input_first) => $Row_content__label($scope["#childScope/0"], input_first);
const $input$1 = ($scope, input) => {
	$input_prefix$1($scope, input.prefix);
	$input_first($scope, input.first);
};
const $input_prefix__closure = /*@__PURE__*/ _closure($Row_content__input_prefix);
const $input_prefix$1 = /*@__PURE__*/ _const("input_prefix", $input_prefix__closure);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
const $if_content__input_prefix = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_prefix#3", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_prefix$1($scope["#childScope/0"], $scope._.input_prefix)));
const $if_content__setup = ($scope) => {
	$if_content__input_prefix._($scope);
	$if_content__first._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__first = /*@__PURE__*/ _register("__tests__/template.marko/setup/first#4", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_first($scope["#childScope/0"], $scope._.first)));
const $first = /*@__PURE__*/ _fill("__tests__/template.marko/fill/first#1", /*@__PURE__*/ _fill_let("first/7", ($scope) => {
	_text($scope["#text/1"], $scope.first);
	$if_content__first($scope);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$first($scope, $scope.first + "!");
}));
function $setup($scope) {
	$first($scope, "x");
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/2", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_prefix($scope, input.prefix);
};
const $input_prefix = /*@__PURE__*/ _const("input_prefix", $if_content__input_prefix);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
