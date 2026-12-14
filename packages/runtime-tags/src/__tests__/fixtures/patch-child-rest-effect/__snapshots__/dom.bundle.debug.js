// tags/dump/index.marko
const $template$1 = "<p> </p>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input$1 = ($scope, input) => {
	_text($scope["#text/0"], JSON.stringify(input));
	$input_label($scope, input.label);
};
const $input_label__script = _script_patch("__tests__/tags/dump/index.marko_0_input_label#3 input_label", ($scope) => {
	{
		const el = document.querySelector("main");
		el.dataset.log = (el.dataset.log || "") + "[" + $scope.input_label + "]";
	}
});
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__script);
var dump_default = /*@__PURE__*/ _template("__tests__/tags/dump/index.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<button>+</button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}& l`)("D l");
const $input_title__OR__count = /*@__PURE__*/ _or(6, ($scope) => $input$1($scope["#childScope/0"], {
	value: $scope.count,
	label: $scope.input_title
}), "__tests__/template.marko_0_input_title#4_count#5/setup");
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#5/fill", "count/5", $input_title__OR__count);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__OR__count);
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
