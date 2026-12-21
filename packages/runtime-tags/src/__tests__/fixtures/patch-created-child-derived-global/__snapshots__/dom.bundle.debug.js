// tags/preview.marko
const $template$1 = "<output> </output>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $next__$global_prefix = /*@__PURE__*/ _fill_global("__tests__/tags/preview.marko/global/$global_prefix#0", /*@__PURE__*/ _global_or(5, ($scope) => _text($scope["#text/0"], _debug_global_read($scope.$global, "prefix") + $scope.next)), "prefix");
const $next = /*@__PURE__*/ _const("next", $next__$global_prefix);
const $input_page = ($scope, input_page) => $next($scope, input_page + 1);
const $input$1 = ($scope, input) => $input_page($scope, input.page);
var preview_default = /*@__PURE__*/ _template("__tests__/tags/preview.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__page = /*@__PURE__*/ _fill("__tests__/template.marko/fill/page#2", /*@__PURE__*/ _fill_let("page/2", ($scope) => $input_page($scope["#childScope/1"], $scope.page)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__page($scope, +$scope.page + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__page($scope, 1);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<button>next</button>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
