// tags/user-label.marko
const $template$1 = "<p> </p>";
const $walks$1 = " D l";
const $input_show__OR__name = /*@__PURE__*/ _or_setup("__tests__/tags/user-label.marko/setup/input_show+name#2", 6, ($scope) => _text($scope["#text/1"], $scope.input_show ? $scope.name : "hidden"));
const $name = /*@__PURE__*/ _const("name", $input_show__OR__name);
const $setup__$global_user__script = _fill_global_resume("__tests__/tags/user-label.marko/effect#0", _script_patch("__tests__/tags/user-label.marko/effect#0", ($scope) => _debug_el_read($scope["#p/0"]).title = $scope.$global.user), "user");
const $setup__$global_user = /*@__PURE__*/ _fill_global("__tests__/tags/user-label.marko/global/$global_user#1", ($scope) => {
	$name($scope, $scope.$global.user);
	$setup__$global_user__script($scope);
}, "user");
const $setup$1 = $setup__$global_user;
const $input_show$1 = /*@__PURE__*/ _const("input_show", $input_show__OR__name);
const $input$1 = ($scope, input) => $input_show$1($scope, input.show);
var user_label_default = /*@__PURE__*/ _template("__tests__/tags/user-label.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}<!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&%c`)($walks$1);
const $if_content__open = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $input_show$1($scope["#childScope/0"], $scope._.open));
const $if_content__setup = ($scope) => {
	$if_content__open._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $if = /*@__PURE__*/ _if("#text/2", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/6", ($scope) => {
	$if($scope, $scope.open ? 0 : 1);
	$if_content__open($scope);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$open($scope, true);
	$setup__script($scope);
}
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/1"], input_show);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
