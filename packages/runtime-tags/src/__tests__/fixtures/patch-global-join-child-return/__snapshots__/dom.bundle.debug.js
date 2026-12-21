// tags/child.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_v__OR__input_w = /*@__PURE__*/ _or_setup("__tests__/tags/child.marko/setup/input_v+input_w#0", 4, ($scope) => _return($scope, $scope.input_v + $scope.input_w + "!"));
const $input_v = /*@__PURE__*/ _const("input_v", $input_v__OR__input_w);
const $input_w = /*@__PURE__*/ _const("input_w", $input_v__OR__input_w);
const $input$1 = ($scope, input) => {
	$input_v($scope, input.v);
	$input_w($scope, input.w);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>t</button>${_w0}<p> </p>`)("");
const $walks = /*@__PURE__*/ ((_w0) => ` 0${_w0}&bD l`)("");
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#3", /*@__PURE__*/ _fill_let("n/7", ($scope) => $input_w($scope["#childScope/1"], $scope.n)));
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	_var($scope, "#childScope/1", $x);
	$n($scope, 0);
	$setup__script($scope);
}
const $x__$global_brand__script = _fill_global_resume("__tests__/template.marko/effect/x#1", _script_patch("__tests__/template.marko/effect/x#1", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.x, _debug_global_read($scope.$global, "brand"));
}), "brand");
const $x__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/effect/x#1", /*@__PURE__*/ _global_or(9, ($scope) => {
	_text($scope["#text/3"], $scope.x + _debug_global_read($scope.$global, "brand"));
	$x__$global_brand__script($scope);
}, "#scopeOffset/2"), "brand");
const $x = _var_resume("__tests__/template.marko/var/x#0", /*@__PURE__*/ _const("x", $x__$global_brand));
const $input_label = ($scope, input_label) => $input_v($scope["#childScope/1"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
