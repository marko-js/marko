// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = ($_) => {};
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/0"], input_show);
const $input_x = ($scope, input_x) => $input_x$1($scope["#childScope/0"], input_x);
const $input_y = ($scope, input_y) => $input_y$1($scope["#childScope/0"], input_y);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_x($scope, input.x);
	$input_y($scope, input.y);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

// tags/view.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__a__OR__b = /*@__PURE__*/ _or(4, ($scope) => _text($scope["#text/0"], $scope.a + $scope.b));
const $if_content__a = /*@__PURE__*/ _fill("__tests__/tags/view.marko/fill/a#2", /*@__PURE__*/ _fill_let("a/2", $if_content__a__OR__b));
const $if_content__input_x = /*@__PURE__*/ _register("__tests__/tags/view.marko/setup/input_x#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__a($scope, $scope._.input_x)));
const $if_content__setup__script = _script("__tests__/tags/view.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$if_content__a($scope, +$scope.a + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_x._($scope);
	$if_content__input_y._($scope);
	$if_content__setup__script($scope);
};
const $if_content__b = _fill_resume("__tests__/tags/view.marko/fill/b#3", /*@__PURE__*/ _fill_let("b/3", $if_content__a__OR__b));
const $if_content__input_y = /*@__PURE__*/ _register("__tests__/tags/view.marko/setup/input_y#5", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__b($scope, $scope._.input_y)));
const $if = /*@__PURE__*/ _if("#text/0", "<span> </span><button>+</button>", "D l ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_x($scope, input.x);
	$input_y($scope, input.y);
};
const $input_x = /*@__PURE__*/ _const("input_x", $if_content__input_x);
const $input_y = /*@__PURE__*/ _const("input_y", $if_content__input_y);
var view_default = /*@__PURE__*/ _template("__tests__/tags/view.marko", $template, "b%c", 0, $input);
