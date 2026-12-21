// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<p> </p>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($walks$1);
const $input_label = ($scope, input_label) => _text($scope["#text/0"], input_label);
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$input_promise($scope["#childScope/1"], resolveAfter(1, 1));
}
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/shows-value.marko
const $template = "<button>set</button><!><!>";
const $walks = " b%c";
const $await_content__count__OR__value = /*@__PURE__*/ _or_setup("__tests__/tags/shows-value.marko/setup/count+value#4", 3, ($scope) => _text($scope["#text/0"], $scope._.count + $scope.value));
const $await_content__count = /*@__PURE__*/ _closure_get_setup("__tests__/tags/shows-value.marko/subscribe/count#1", "count/6", $await_content__count__OR__value);
const $await_content__setup = $await_content__count;
const $await_content__value = /*@__PURE__*/ _const("value", $await_content__count__OR__value);
const $await_content__$params = $await_content__value;
const $count__closure = /*@__PURE__*/ _closure($await_content__count);
const $count = /*@__PURE__*/ _fill("__tests__/tags/shows-value.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/5", $count__closure));
const $setup__script = _script("__tests__/tags/shows-value.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, 5);
}));
function $setup($scope) {
	$await_content($scope);
	$count($scope, 1);
	$setup__script($scope);
}
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<span> </span>", "D ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $input_promise = $await_promise;
const $input = ($scope, input) => $input_promise($scope, input.promise);
var shows_value_default = /*@__PURE__*/ _template("__tests__/tags/shows-value.marko", $template, $walks, $setup, $input);
