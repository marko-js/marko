// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $if_content__input_label__OR__n__script = _script_patch(_filled_id("__tests__/tags/panel.marko/effect/input_label+n#0 ^input_label"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.n, $scope._.input_label);
});
const $if_content__input_label__OR__n = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/input_label+n#5", 4, $if_content__input_label__OR__n__script);
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/tags/panel.marko/setup/input_label#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	_text($scope["#text/2"], $scope._.input_label);
	$if_content__input_label__OR__n($scope);
}));
const $if_content__n = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/n#3", /*@__PURE__*/ _fill_let("n/3", ($scope) => {
	_text($scope["#text/1"], $scope.n);
	$if_content__input_label__OR__n($scope);
}));
const $if_content__setup__script = _script("__tests__/tags/panel.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__n($scope, +$scope.n + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__n($scope, 0);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<button class=inc> </button><em> </em>", " D lD ", $if_content__setup, "<p>ok</p>");
const $input_error$1 = ($scope, input_error) => $if($scope, input_error ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_error$1($scope, input.error);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $label = /*@__PURE__*/ _fill("__tests__/template.marko/fill/label#1", /*@__PURE__*/ _fill_let("label/5", ($scope) => $input_label($scope["#childScope/1"], $scope.label)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$label($scope, $scope.label + "!");
}));
function $setup($scope) {
	$label($scope, "label");
	$setup__script($scope);
}
const $input_error = ($scope, input_error) => $input_error$1($scope["#childScope/1"], input_error);
const $input = ($scope, input) => $input_error($scope, input.error);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
