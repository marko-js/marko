// tags/doubler/index.marko
const $template$1 = "<span>x2</span>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
const $double$1 = /*@__PURE__*/ _const("double", ($scope) => _return($scope, $scope.double));
const $input_value = ($scope, input_value) => $double$1($scope, input_value * 2);
const $input$1 = ($scope, input) => $input_value($scope, input.value);
var doubler_default = /*@__PURE__*/ _template("__tests__/tags/doubler/index.marko", $template$1, "b", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<!><button>+</button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D0${_w0}&%b l`)("b");
const $if_content__count = /*@__PURE__*/ _register("__tests__/template.marko/setup/count#4", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => _text($scope["#text/0"], $scope._.count)));
const $if_content__setup = $if_content__count;
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/7", $if_content__count));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/3"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	_var($scope, "#childScope/0", $double);
	$count($scope, 0);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/2", "<p>big <!></p>", "Db%", $if_content__setup);
const $double = _var_resume("__tests__/template.marko/var/double#0", ($scope, double) => $if($scope, double > 4 ? 0 : 1));
const $input_n = ($scope, input_n) => $input_value($scope["#childScope/0"], input_n);
const $input = ($scope, input) => $input_n($scope, input.n);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
