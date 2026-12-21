// tags/x.marko
const $template$3 = "";
const $walks$3 = "";
const $setup$3 = ($_) => {};
const $input_p__OR__input_q = /*@__PURE__*/ _or_setup("__tests__/tags/x.marko/setup/input_p+input_q#0", 4, ($scope) => _return($scope, $scope.input_p + $scope.input_q));
const $input_p$1 = /*@__PURE__*/ _const("input_p", $input_p__OR__input_q);
const $input_q = /*@__PURE__*/ _const("input_q", $input_p__OR__input_q);
const $input$2 = ($scope, input) => {
	$input_p$1($scope, input.p);
	$input_q($scope, input.q);
};
var x_default = /*@__PURE__*/ _template("__tests__/tags/x.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/y.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = ($_) => {};
const $input_p = /*@__PURE__*/ _const("input_p", ($scope) => _return($scope, $scope.input_p + "?"));
const $input$1 = ($scope, input) => $input_p($scope, input.p);
var y_default = /*@__PURE__*/ _template("__tests__/tags/y.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// tags/gate.marko
const $template$1 = "<!><!><p> </p>";
const $walks$1 = "b1bD l";
const $flag__OR__v = /*@__PURE__*/ _or_setup("__tests__/tags/gate.marko/setup/flag+v#2", 8, ($scope) => _text($scope["#text/2"], $scope.v + $scope.flag), 1, "#scopeOffset/1");
const $flag = /*@__PURE__*/ _const("flag", $flag__OR__v);
const $setup__$global_flag = /*@__PURE__*/ _fill_global("__tests__/tags/gate.marko/global/$global_flag#1", ($scope) => $flag($scope, $scope.$global.flag), "flag");
const $setup$1 = $setup__$global_flag;
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $v);
const $v = _var_resume("__tests__/tags/gate.marko/var/v#0", /*@__PURE__*/ _const("v", $flag__OR__v));
const $input_on = ($scope, input_on) => $dynamicTag($scope, input_on ? x_default : y_default, ($_) => ({
	p: "k",
	q: "!"
}));
const $input = ($scope, input) => $input_on($scope, input.on);
var gate_default = /*@__PURE__*/ _template("__tests__/tags/gate.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1);
const $on = /*@__PURE__*/ _fill("__tests__/template.marko/fill/on#1", /*@__PURE__*/ _fill_let("on/2", ($scope) => $input_on($scope["#childScope/1"], $scope.on)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$on($scope, !$scope.on);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$on($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
