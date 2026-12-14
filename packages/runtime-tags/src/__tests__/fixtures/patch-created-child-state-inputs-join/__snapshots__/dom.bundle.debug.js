// tags/child.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $input_a__OR__input_b__script = _script_patch("__tests__/tags/child.marko_0_input_a#2_input_b#3 input_a input_b", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.input_a, $scope.input_b);
});
const $input_a__OR__input_b = /*@__PURE__*/ _or(4, $input_a__OR__input_b__script, "__tests__/tags/child.marko_0_input_a#2_input_b#3/setup");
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
const $if_content__q = /*@__PURE__*/ _fill_let("__tests__/template.marko_1_q#3/fill", "q/3", ($scope) => {
	_text($scope["#text/1"], $scope.q);
	$input_a($scope["#childScope/2"], $scope.q);
});
const $if_content__r = _fill_let_resume("__tests__/template.marko_1_r#4/fill", "r/4", ($scope) => $input_b($scope["#childScope/2"], $scope.r));
const $if_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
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
