// tags/one.marko
const $template$3 = "<i>one</i>";
const $walks$3 = "b";
const $setup$3 = ($_) => {};
const $input_a$2 = /*@__PURE__*/ _const("input_a", ($scope) => _return($scope, $scope.input_a + "!"));
const $input$3 = ($scope, input) => $input_a$2($scope, input.a);
var one_default = /*@__PURE__*/ _template("__tests__/tags/one.marko", $template$3, "b", 0, /*@__PURE__*/ _debug_return_setup($input$3));

// tags/two.marko
const $template$2 = "<b>two</b>";
const $walks$2 = "b";
const $setup$2 = ($_) => {};
const $input_a$1 = /*@__PURE__*/ _const("input_a", ($scope) => _return($scope, $scope.input_a + "?"));
const $input$2 = ($scope, input) => $input_a$1($scope, input.a);
var two_default = /*@__PURE__*/ _template("__tests__/tags/two.marko", $template$2, "b", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/thing.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_k = /*@__PURE__*/ _const("input_k", ($scope) => _return($scope, $scope.input_k));
const $input$1 = ($scope, input) => $input_k($scope, input.k);
var thing_default = /*@__PURE__*/ _template("__tests__/tags/thing.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $if_content__x);
const $if_content__input_which__OR__input_a = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_which+input_a#5", 5, ($scope) => $if_content__dynamicTag($scope, $scope._.input_which ? one_default : two_default, ($_) => ({ a: $scope._.input_a })));
const $if_content__input_which = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_which#3", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_which__OR__input_a));
const $if_content__setup = ($scope) => {
	$if_content__input_which._($scope);
	$if_content__input_a._($scope);
	_var($scope, "#childScope/2", $if_content__value);
};
const $if_content__input_a = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_a#4", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_which__OR__input_a));
const $if_content__x = _var_resume("__tests__/template.marko/var/x#0", ($scope, x) => $input_k($scope["#childScope/2"], x));
const $if_content__value = _var_resume("__tests__/template.marko/var/value#1", ($scope, value) => _text($scope["#text/4"], value));
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<span> </span>`)(""), /*@__PURE__*/ ((_w0) => `b10${_w0}&bD l`)(""), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_which($scope, input.which);
	$input_a($scope, input.a);
};
const $input_which = /*@__PURE__*/ _const("input_which", $if_content__input_which);
const $input_a = /*@__PURE__*/ _const("input_a", $if_content__input_a);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
