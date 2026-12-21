// tags/panel.marko
const $template$1 = "<button class=o>o</button><!><!>";
const $walks$1 = " b%c";
const $placeholder_content = _content_resume("__tests__/tags/panel.marko/content#4", "loading");
const $if_content__input_b = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_b#3", "input_b/8", ($scope) => _text($scope["#text/0"], $scope._._._.input_b), ($scope) => $scope._._._, "__tests__/tags/panel.marko/subscribers/input_b#8", 0);
const $if_content__setup = $if_content__input_b;
const $await_content__if = /*@__PURE__*/ _if("#text/0", "<span> </span>", "D ", $if_content__setup);
const $await_content__open = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/open#2", "open/9", ($scope) => $await_content__if($scope, $scope._._.open ? 0 : 1), ($scope) => $scope._._);
const $await_content__setup = $await_content__open;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__input_outer = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_outer#1", "input_outer/7", ($scope) => $try_content__await_promise($scope, $scope._.input_outer));
const $try_content__setup = ($scope) => {
	$try_content__input_outer($scope);
	$await_content($scope);
};
const $open__closure = /*@__PURE__*/ _closure($await_content__open);
const $open = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/open#5", /*@__PURE__*/ _fill_let("open/6", $open__closure));
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script$1 = _script("__tests__/tags/panel.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$1($scope) {
	$open($scope, true);
	$try($scope);
	$setup__script$1($scope);
}
const $input$1 = ($scope, input) => {
	$input_outer$1($scope, input.outer);
	$input_b$1($scope, input.b);
};
const $input_outer__closure = /*@__PURE__*/ _closure($try_content__input_outer);
const $input_outer$1 = /*@__PURE__*/ _const("input_outer", $input_outer__closure);
const $input_b__closure = /*@__PURE__*/ _closure($if_content__input_b);
const $input_b$1 = /*@__PURE__*/ _const("input_b", $input_b__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button class=s>s</button>${_w0}${_w1}<!>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)($walks$1, $walks$1);
const $s = /*@__PURE__*/ _fill("__tests__/template.marko/fill/s#1", /*@__PURE__*/ _fill_let("s/7", ($scope) => $input_b$1($scope["#childScope/1"], $scope.s)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$s($scope, $scope.s + "!");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$setup$1($scope["#childScope/2"]);
	$s($scope, "s");
	$setup__script($scope);
}
const $input_outer = ($scope, input_outer) => {
	$input_outer$1($scope["#childScope/1"], input_outer);
	$input_outer$1($scope["#childScope/2"], input_outer);
};
const $input_b = ($scope, input_b) => $input_b$1($scope["#childScope/2"], input_b);
const $input = ($scope, input) => {
	$input_outer($scope, input.outer);
	$input_b($scope, input.b);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
