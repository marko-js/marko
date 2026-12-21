// tags/user-label.marko
const $template$1 = "<p> </p><button>log</button>";
const $walks$1 = "D l b";
const $input_show__$global_user = /*@__PURE__*/ _fill_global("__tests__/tags/user-label.marko/global/$global_user#1", /*@__PURE__*/ _global_or(5, ($scope) => _text($scope["#text/0"], $scope.input_show ? _debug_global_read($scope.$global, "user") : "hidden")), "user");
const $input_show$1 = /*@__PURE__*/ _const("input_show", $input_show__$global_user);
const $setup__script$1 = _script("__tests__/tags/user-label.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	console.log($scope.input_show);
}));
const $setup$1 = $setup__script$1;
const $input$1 = ($scope, input) => $input_show$1($scope, input.show);
var user_label_default = /*@__PURE__*/ _template("__tests__/tags/user-label.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button>toggle</button>${_w0}${_w1}`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b/${_w0}&/${_w1}&`)($walks$1, $walks$1);
const $show = /*@__PURE__*/ _fill("__tests__/template.marko/fill/show#1", /*@__PURE__*/ _fill_let("show/6", ($scope) => $input_show$1($scope["#childScope/1"], $scope.show)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, !$scope.show);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$setup$1($scope["#childScope/2"]);
	$show($scope, true);
	$setup__script($scope);
}
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/2"], input_show);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
