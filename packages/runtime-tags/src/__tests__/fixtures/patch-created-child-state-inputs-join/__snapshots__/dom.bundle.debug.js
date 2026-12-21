// tags/child.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_a__OR__input_b__script = _script_patch(_filled_id("__tests__/tags/child.marko/effect/input_a+input_b#0 input_a input_b"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.input_a, $scope.input_b);
});
const $input_a__OR__input_b = /*@__PURE__*/ _or_setup("__tests__/tags/child.marko/setup/input_a+input_b#1", 4, $input_a__OR__input_b__script);
const $input_a = /*@__PURE__*/ _const("input_a", $input_a__OR__input_b);
const $input_b = /*@__PURE__*/ _const("input_b", $input_a__OR__input_b);
const $input$1 = ($scope, input) => {
	$input_a($scope, input.a);
	$input_b($scope, input.b);
};
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", "", "", 0, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__q = /*@__PURE__*/ _fill("__tests__/template.marko/fill/q#2", /*@__PURE__*/ _fill_let("q/3", ($scope) => {
	_text($scope["#text/1"], $scope.q);
	$input_a($scope["#childScope/2"], $scope.q);
}));
const $if_content__r = _fill_resume("__tests__/template.marko/fill/r#3", /*@__PURE__*/ _fill_let("r/4", ($scope) => $input_b($scope["#childScope/2"], $scope.r)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__q($scope, $scope.q + "!");
}));
const $if_content__setup = ($scope) => {
	$if_content__q($scope, "q");
	$if_content__r($scope, "r");
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<button class=q> </button>${_w0}`)(""), /*@__PURE__*/ ((_w0) => ` D /${_w0}&l`)(""), $if_content__setup, "<p>ok</p>");
const $input_error = ($scope, input_error) => $if($scope, input_error ? 0 : 1);
const $input = ($scope, input) => $input_error($scope, input.error);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
