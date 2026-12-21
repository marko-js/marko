// tags/counter.marko
const $template$1 = "<button class=set>Set</button><output> </output>";
const $walks$1 = " bD l";
const $field = /*@__PURE__*/ _let_change("field/6");
const $quantity$1 = _let("quantity/5", ($scope) => {
	_text($scope["#text/1"], $scope.quantity);
	$field($scope, $scope.quantity, $valueChange($scope));
});
const $input_initial = $quantity$1;
const $setup__script$1 = _script("__tests__/tags/counter.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$field($scope, 2);
}));
const $setup$1 = $setup__script$1;
const $input$1 = ($scope, input) => $input_initial($scope, input.initial);
const $valueChange = ($scope) => (_new_quantity) => $quantity$1($scope, _new_quantity);
_resumed["__tests__/tags/counter.marko/fn/$valueChange#0"] = $valueChange;
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<button class=reset>Reset</button><!><!>";
const $walks = " b%c";
const $if_content__input_quantity = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_quantity#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_initial($scope["#childScope/0"], $scope._.input_quantity)));
const $if_content__setup = ($scope) => {
	$if_content__input_quantity._($scope);
	$if_content__quantity._($scope);
	$setup$1($scope["#childScope/0"]);
	$setup$1($scope["#childScope/1"]);
};
const $if_content__quantity = /*@__PURE__*/ _register("__tests__/template.marko/setup/quantity#4", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_initial($scope["#childScope/1"], $scope._.quantity)));
const $quantity = /*@__PURE__*/ _fill("__tests__/template.marko/fill/quantity#1", /*@__PURE__*/ _fill_let("quantity/6", $if_content__quantity));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$quantity($scope, 0);
}));
function $setup($scope) {
	$quantity($scope, 1);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$1, $template$1), /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)($walks$1, $walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_quantity($scope, input.quantity);
};
const $input_quantity = /*@__PURE__*/ _const("input_quantity", $if_content__input_quantity);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
