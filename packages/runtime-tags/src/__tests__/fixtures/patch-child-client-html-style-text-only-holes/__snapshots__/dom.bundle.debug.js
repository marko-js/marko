// tags/v:panel.marko.css
var v_panel_marko_default = "\n  .panel {\n    color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19child-19client-19html-19style-19text-19only-19holes-1btags-1bpanel-1amarko_0);\n  }\n";

// tags/panel.marko
const $template$1 = "<style></style><div class=panel><p> </p><span> </span><!----></div>";
const $walks$1 = " bE lD l l";
function $setup$1($scope) {
	_style_shell($scope, "#style/0");
}
const $input_color = /*@__PURE__*/ _const("input_color", ($scope) => _style_rule_item($scope["#style/0"], "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19child-19client-19html-19style-19text-19only-19holes-1btags-1bpanel-1amarko_0", $scope.input_color));
const $input_label$1 = ($scope, input_label) => _text($scope["#text/1"], input_label);
const $input_html = ($scope, input_html) => _html($scope, input_html, "#text/2");
const $input_note = /*@__PURE__*/ _const("input_note", ($scope) => _text($scope["#comment/3"], $scope.input_note));
const $input$1 = ($scope, input) => {
	$input_color($scope, input.color);
	$input_label$1($scope, input.label);
	$input_html($scope, input.html);
	$input_note($scope, input.note);
};
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<button>+</button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}& l`)($walks$1);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/5", ($scope) => {
	$input_html($scope["#childScope/0"], `<b>${$scope.n}</b>`);
	$input_color($scope["#childScope/0"], $scope.n ? "red" : "blue");
	$input_note($scope["#childScope/0"], `n${$scope.n}`);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$n($scope, 0);
	$setup__script($scope);
}
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
