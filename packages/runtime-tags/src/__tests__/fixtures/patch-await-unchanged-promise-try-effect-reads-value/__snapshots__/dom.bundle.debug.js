// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_promise($scope["#childScope/0"], resolveAfter(1, 1));
}
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/rows.marko
const $template = "<p> </p><!><!>";
const $walks = "D l%c";
const $catch_content2 = _content_resume("__tests__/tags/rows.marko/content#6", "failed");
const $catch_content = _content_resume("__tests__/tags/rows.marko/content#5", "failed");
const $try_content2__value__script = _script_patch(_filled_id("__tests__/tags/rows.marko/effect/value#3 ^value"), ($scope) => console.log("value", $scope._.value));
const $try_content2__value = /*@__PURE__*/ _closure_get_setup("__tests__/tags/rows.marko/subscribe/value#4", "value/8", $try_content2__value__script);
const $try_content2__setup = $try_content2__value;
const $await_content2__try = /*@__PURE__*/ _try("#text/0", 0, 0, $try_content2__setup, 0, $catch_content);
const $await_content2__setup = $await_content2__try;
const $await_content2__value__closure = /*@__PURE__*/ _closure($try_content2__value);
const $await_content2__value = /*@__PURE__*/ _const("value", $await_content2__value__closure);
const $await_content2__$params = $await_content2__value;
const $try_content__input_label__OR__value__script = _script_patch(_filled_id("__tests__/tags/rows.marko/effect/input_label+value#0 ^^^input_label ^value"), ($scope) => console.log("label", $scope._.value, $scope._._._.input_label));
const $try_content__input_label__OR__value = /*@__PURE__*/ _or_setup("__tests__/tags/rows.marko/setup/input_label+value#11", 0, $try_content__input_label__OR__value__script);
const $try_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/rows.marko/subscribe/input_label#1", "input_label/6", $try_content__input_label__OR__value, ($scope) => $scope._._._);
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__value($scope);
};
const $try_content__value = /*@__PURE__*/ _closure_get_setup("__tests__/tags/rows.marko/subscribe/value#2", "value/8", $try_content__input_label__OR__value);
const $await_content__try = /*@__PURE__*/ _try("#text/0", 0, 0, $try_content__setup, 0, $catch_content2);
const $await_content__setup = $await_content__try;
const $await_content__value__closure = /*@__PURE__*/ _closure($try_content__value);
const $await_content__value = /*@__PURE__*/ _const("value", $await_content__value__closure);
const $await_content__$params = $await_content__value;
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content2__setup);
const $for_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<!><!><!>", "b%", $await_content__setup);
const $for_content__await_promise2 = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $for_content__input_promise = /*@__PURE__*/ _register("__tests__/tags/rows.marko/setup/input_promise#8", /*@__PURE__*/ _for_closure("#text/1", ($scope) => {
	$for_content__await_promise($scope, $scope._.input_promise);
	$for_content__await_promise2($scope, $scope._.input_promise);
}, 7));
const $for_content__setup = ($scope) => {
	$for_content__input_promise._($scope);
	$await_content2($scope);
	$await_content($scope);
};
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/0"], $scope.input_label);
	$input_label__closure($scope);
});
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<!><!><!><!>", "b%b%", $for_content__setup);
function $setup($scope) {
	$for($scope, [[1, 2]]);
}
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_promise($scope, input.promise);
};
const $input_promise = /*@__PURE__*/ _const("input_promise", $for_content__input_promise);
var rows_default = /*@__PURE__*/ _template("__tests__/tags/rows.marko", $template, $walks, $setup, $input);
