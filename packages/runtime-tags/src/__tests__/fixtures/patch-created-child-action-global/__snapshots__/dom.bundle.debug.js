// tags/counter.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
const $setup__script = _script("__tests__/tags/counter.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.input.increment();
}));
const $setup$1 = $setup__script;
const $input_label__$global_suffix = /*@__PURE__*/ _fill_global("__tests__/tags/counter.marko/global/$global_suffix#1", /*@__PURE__*/ _global_or(5, ($scope) => _text($scope["#text/1"], $scope.input_label + _debug_global_read($scope.$global, "suffix"))), "suffix");
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__$global_suffix);
const $input$1 = /*@__PURE__*/ _const("input", ($scope) => $input_label$1($scope, $scope.input.label));
var counter_default = /*@__PURE__*/ _template("__tests__/tags/counter.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<output> </output><!><!>";
const $walks = "D l%c";
const $if_content__input_label__OR__count = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_label+count#5", 1, ($scope) => $input$1($scope["#childScope/0"], {
	label: $scope._.input_label,
	increment: $increment($scope)
}));
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#3", /*@__PURE__*/ _if_closure("#text/1", 0, $if_content__input_label__OR__count));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$if_content__count._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if_content__count = /*@__PURE__*/ _register("__tests__/template.marko/setup/count#4", /*@__PURE__*/ _if_closure("#text/1", 0, $if_content__input_label__OR__count));
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/6", ($scope) => {
	_text($scope["#text/0"], $scope.count);
	$if_content__count($scope);
}));
function $setup($scope) {
	$count($scope, 0);
}
const $if = /*@__PURE__*/ _if("#text/1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", $if_content__input_label);
const $increment = ($scope) => function() {
	$count($scope._, +$scope._.count + 1);
};
_resumed["__tests__/template.marko/fn/$increment#0"] = $increment;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
