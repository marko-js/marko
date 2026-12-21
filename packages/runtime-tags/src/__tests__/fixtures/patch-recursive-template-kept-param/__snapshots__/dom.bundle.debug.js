// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}</main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_n($scope["#childScope/0"], 2);
	$input_content($scope["#childScope/0"]);
}
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/keeper.marko
const $template$1 = "<button class=toggle>t</button><!><!>";
const $walks$1 = " b%c";
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content__input_content = /*@__PURE__*/ _register("__tests__/tags/keeper.marko/setup/input_content#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_content)));
const $if_content__setup$1 = $if_content__input_content;
const $if$1 = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup$1);
const $open = /*@__PURE__*/ _fill("__tests__/tags/keeper.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if$1($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/tags/keeper.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup$1($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input$1 = ($scope, input) => $input_content$1($scope, input.content);
const $input_content$1 = /*@__PURE__*/ _const("input_content", $if_content__input_content);
var keeper_default = /*@__PURE__*/ _template("__tests__/tags/keeper.marko", $template$1, $walks$1, $setup$1, $input$1);

// tags/level.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1);
const $level_content__input_n = /*@__PURE__*/ _closure_get_setup("__tests__/tags/level.marko/subscribe/input_n#1", "input_n/7", ($scope) => _text($scope["#text/0"], $scope._._.input_n), ($scope) => $scope._._, "__tests__/tags/level.marko/subscribers/input_n#6", 0);
const $level_content__setup = ($scope) => {
	$level_content__input_n($scope);
	$level_content__input_label($scope);
};
const $level_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/level.marko/subscribe/input_label#2", "input_label/8", ($scope) => _text($scope["#text/1"], $scope._._.input_label), ($scope) => $scope._._, "__tests__/tags/level.marko/subscribers/input_label#7", 0);
const $level_content = _content_resume("__tests__/tags/level.marko/content#0", "<em><!>:<!></em>", "D%c%", $level_content__setup);
const $if_content__input_n = /*@__PURE__*/ _register("__tests__/tags/level.marko/setup/input_n#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_n($scope["#childScope/0"], $scope._.input_n - 1)));
const $if_content__setup = ($scope) => {
	$if_content__input_n._($scope);
	$if_content__input_label._($scope);
	$setup($scope["#childScope/0"]);
	$input_content($scope["#childScope/0"], $level_content($scope));
};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/tags/level.marko/setup/input_label#5", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $input_label($scope["#childScope/0"], $scope._.input_label)));
const $input_content = ($scope, input_content) => $input_content$1($scope["#childScope/1"], input_content);
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks), $if_content__setup);
const $input_n__closure = /*@__PURE__*/ _closure($level_content__input_n);
const $input_n = /*@__PURE__*/ _const("input_n", ($scope) => {
	$if($scope, $scope.input_n ? 0 : 1);
	$if_content__input_n($scope);
	$input_n__closure($scope);
});
const $input_label__closure = /*@__PURE__*/ _closure($level_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$if_content__input_label($scope);
	$input_label__closure($scope);
});
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
}
const $input = ($scope, input) => {
	$input_n($scope, input.n);
	$input_label($scope, input.label);
	$input_content($scope, input.content);
};
var level_default = /*@__PURE__*/ _template("__tests__/tags/level.marko", $template, $walks, $setup, $input);
