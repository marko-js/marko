// tags/one.marko
const $template$2 = "<i>one</i>";
const $walks$2 = "b";
const $setup$2 = ($_) => {};
const $input_a$2 = /*@__PURE__*/ _const("input_a", ($scope) => _return($scope, $scope.input_a + "!"));
const $input$2 = ($scope, input) => $input_a$2($scope, input.a);
var one_default = /*@__PURE__*/ _template("__tests__/tags/one.marko", $template$2, "b", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/two.marko
const $template$1 = "<b>two</b>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
const $input_a$1 = /*@__PURE__*/ _const("input_a", ($scope) => _return($scope, $scope.input_a + "?"));
const $input$1 = ($scope, input) => $input_a$1($scope, input.a);
var two_default = /*@__PURE__*/ _template("__tests__/tags/two.marko", $template$1, "b", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $Thing_content__n = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/n#4", "n/11", ($scope) => _return($scope, $scope._.n));
const $Thing_content__setup = $Thing_content__n;
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/2", 0, ($_) => $if_content__x);
const $if_content__input_which__OR__input_a = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_which+input_a#9", 6, ($scope) => $if_content__dynamicTag($scope, $scope._.input_which ? one_default : two_default, ($_) => ({ a: $scope._.input_a })));
const $if_content__input_which = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_which#7", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_which__OR__input_a));
const $if_content__setup = ($scope) => {
	$if_content__input_which._($scope);
	$if_content__input_a._($scope);
	$scope["#childScope/0"]._ = $scope._;
	$Thing_content__setup($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $if_content__a);
};
const $if_content__input_a = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_a#8", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_which__OR__input_a));
const $if_content__a = _var_resume("__tests__/template.marko/var/a#1", ($scope, a) => _text($scope["#text/4"], a));
const $if_content__x = _var_resume("__tests__/template.marko/var/x#2", ($scope, x) => _text($scope["#text/5"], x));
const $n__closure = /*@__PURE__*/ _closure($Thing_content__n);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#5", /*@__PURE__*/ _fill_let("n/8", ($scope) => {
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
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><p><!>:<!></p>", "0&b1bD%c%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_which($scope, input.which);
	$input_a($scope, input.a);
};
const $input_which = /*@__PURE__*/ _const("input_which", $if_content__input_which);
const $input_a = /*@__PURE__*/ _const("input_a", $if_content__input_a);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
