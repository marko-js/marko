// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_n($scope["#childScope/0"], 1);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/panel.marko
const $template = "<button>set</button><!><!>";
const $walks = " b%c";
const $await_content__count__OR__value = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/count+value#5", 3, ($scope) => _text($scope["#text/0"], $scope._.count + $scope.value));
const $await_content__count = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/count#1", "count/7", $await_content__count__OR__value);
const $await_content__setup = $await_content__count;
const $await_content__value = /*@__PURE__*/ _const("value", $await_content__count__OR__value);
const $await_content__$params = $await_content__value;
const $count__closure = /*@__PURE__*/ _closure($await_content__count);
const $count = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/count#3", /*@__PURE__*/ _fill_let("count/6", $count__closure));
const $setup__script = _script("__tests__/tags/panel.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, 5);
}));
function $setup($scope) {
	$await_content($scope);
	$count($scope, 1);
	$setup__script($scope);
}
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<span> </span>", "D ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $input_n__$global_n = /*@__PURE__*/ _fill_global("__tests__/tags/panel.marko/global/$global_n#2", /*@__PURE__*/ _global_or(5, ($scope) => $await_promise($scope, resolveAfter($scope.input_n + _debug_global_read($scope.$global, "n"), 1))), "n");
const $input_n = /*@__PURE__*/ _const("input_n", $input_n__$global_n);
const $input = ($scope, input) => $input_n($scope, input.n);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template, $walks, $setup, $input);
