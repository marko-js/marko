// tags/total.marko
const $template$1 = "<output> </output>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input_count__$global_prefix = /*@__PURE__*/ _fill_global("__tests__/tags/total.marko/global/$global_prefix#0", /*@__PURE__*/ _global_or(4, ($scope) => _text($scope["#text/0"], _debug_global_read($scope.$global, "prefix") + $scope.input_count)), "prefix");
const $input_count = /*@__PURE__*/ _const("input_count", $input_count__$global_prefix);
const $input$1 = ($scope, input) => $input_count($scope, input.count);
var total_default = /*@__PURE__*/ _template("__tests__/tags/total.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/2", ($scope) => $input_count($scope["#childScope/1"], $scope.count)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__count($scope, +$scope.count + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__count($scope, 0);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<button>+</button>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
