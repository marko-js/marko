// tags/card.marko
const $template$2 = "<p><!>:<!></p>";
const $walks$2 = "D%c%l";
const $setup$2 = ($_) => {};
const $input_opts_label = ($scope, input_opts_label) => _text($scope["#text/0"], input_opts_label.toUpperCase());
const $input_title$2 = ($scope, input_title) => _text($scope["#text/1"], input_title);
const $input$2 = ($scope, input) => {
	$input_opts($scope, input.opts);
	$input_title$2($scope, input.title);
};
const $input_opts = ($scope, input_opts) => $input_opts_label($scope, input_opts?.label);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$2, $walks$2, 0, $input$2);

// tags/mid.marko
const $template$1 = $template$2;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2);
const $setup$1 = ($_) => {};
const $input_n$1 = ($scope, input_n) => $input_opts($scope["#childScope/0"], { label: "n" + input_n });
const $input_title$1 = ($scope, input_title) => $input_title$2($scope["#childScope/0"], input_title);
const $input$1 = ($scope, input) => {
	$input_n$1($scope, input.n);
	$input_title$1($scope, input.title);
};
var mid_default = /*@__PURE__*/ _template("__tests__/tags/mid.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=inc>inc</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/6", ($scope) => $input_n$1($scope["#childScope/1"], $scope.n)));
const $input_n = $n;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
const $setup = $setup__script;
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/1"], input_title);
const $input = ($scope, input) => {
	$input_n($scope, input.n);
	$input_title($scope, input.title);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
