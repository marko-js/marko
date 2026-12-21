// tags/child.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $if_content__input_a__OR__input_b = /*@__PURE__*/ _or_setup("__tests__/tags/child.marko/setup/input_a+input_b#4", 2, ($scope) => _text($scope["#text/0"], $scope._.input_a + $scope._.input_b));
const $if_content__input_a__script = _script_patch(_filled_id("__tests__/tags/child.marko/effect/input_a#0 ^input_a"), ($scope) => _on($scope["#button/1"], "click", $scope._.input_a ? () => console.log($scope._.input_a) : undefined));
const $if_content__input_a = /*@__PURE__*/ _register("__tests__/tags/child.marko/setup/input_a#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	$if_content__input_a__OR__input_b($scope);
	$if_content__input_a__script($scope);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_a._($scope);
	$if_content__input_b._($scope);
};
const $if_content__input_b = /*@__PURE__*/ _register("__tests__/tags/child.marko/setup/input_b#3", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_a__OR__input_b));
const $if = /*@__PURE__*/ _if("#text/0", "<span> </span><button class=log>log</button>", "D l ", $if_content__setup);
const $input_show$1 = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_show$1($scope, input.show);
	$input_a$1($scope, input.a);
	$input_b$1($scope, input.b);
};
const $input_a$1 = /*@__PURE__*/ _const("input_a", $if_content__input_a);
const $input_b$1 = /*@__PURE__*/ _const("input_b", $if_content__input_b);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button class=bump>bump</button>${_w0}${_w1}<!>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)("b%c", "b%c");
const $a = /*@__PURE__*/ _fill("__tests__/template.marko/fill/a#1", /*@__PURE__*/ _fill_let("a/8", ($scope) => $input_a$1($scope["#childScope/2"], $scope.a)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$a($scope, $scope.a + "!");
}));
function $setup($scope) {
	$a($scope, "s");
	$setup__script($scope);
}
const $input_show = ($scope, input_show) => {
	$input_show$1($scope["#childScope/1"], input_show);
	$input_show$1($scope["#childScope/2"], input_show);
};
const $input_a = ($scope, input_a) => $input_a$1($scope["#childScope/1"], input_a);
const $input_b = ($scope, input_b) => {
	$input_b$1($scope["#childScope/1"], input_b);
	$input_b$1($scope["#childScope/2"], input_b);
};
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_a($scope, input.a);
	$input_b($scope, input.b);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
