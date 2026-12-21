// tags/counter.marko
const $template$2 = "<button class=inc><!> <!></button>";
const $walks$2 = " D%c%l";
const $n = /*@__PURE__*/ _fill("__tests__/tags/counter.marko/fill/n#1", /*@__PURE__*/ _fill_let("n/6", ($scope) => {
	_text($scope["#text/2"], $scope.n);
	_return($scope, $scope.n);
}));
const $setup__script = _script("__tests__/tags/counter.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup$2($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
const $input_label$2 = ($scope, input_label) => _text($scope["#text/1"], input_label);
const $input$2 = ($scope, input) => $input_label$2($scope, input.label);
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template$2, $walks$2, /*@__PURE__*/ _debug_return_setup($setup$2), $input$2);

// tags/other.marko
const $template$1 = "<i> </i>";
const $walks$1 = "D l";
const $input_label$1 = ($scope, input_label) => _text($scope["#text/0"], input_label);
function $setup$1($scope) {
	_return($scope, -1);
}
const $input$1 = ($scope, input) => $input_label$1($scope, input.label);
var other_default = /*@__PURE__*/ _template("__tests__/tags/other.marko", $template$1, "D l", /*@__PURE__*/ _debug_return_setup($setup$1), $input$1);

// template.marko
const $template = "<!><!><p> </p>";
const $walks = "b1b D l";
const $setup = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $count);
const $count__script = _script("__tests__/template.marko/effect/count#1", ($scope) => _debug_el_read($scope["#p/2"]).dataset.count = String($scope.count));
const $count = _var_resume("__tests__/template.marko/var/count#0", /*@__PURE__*/ _fill("__tests__/template.marko/var/count#0", /*@__PURE__*/ _const("count", ($scope) => {
	_text($scope["#text/3"], $scope.count);
	$count__script($scope);
})));
const $input_which__OR__input_label = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_which+input_label#2", 8, ($scope) => $dynamicTag($scope, $scope.input_which ? counter_default : other_default, ($_) => ({ label: $scope.input_label })));
const $input_which = /*@__PURE__*/ _const("input_which", $input_which__OR__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_which__OR__input_label);
const $input = ($scope, input) => {
	$input_which($scope, input.which);
	$input_label($scope, input.label);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
