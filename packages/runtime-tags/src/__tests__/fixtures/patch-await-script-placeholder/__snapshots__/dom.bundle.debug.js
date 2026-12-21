// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $await_content__value__script = _script_patch(_filled_id("__tests__/template.marko/effect/value#2 value"), ($scope) => document.querySelector("main").dataset.seen = $scope.value);
const $await_content__value = /*@__PURE__*/ _const("value", ($scope) => {
	_text($scope["#text/0"], $scope.value);
	$await_content__value__script($scope);
});
const $await_content__$params = $await_content__value;
const $placeholder_content = _content_resume("__tests__/template.marko/content#1", "loading");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span id=v> </span>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#0", "input_promise/4", ($scope) => $try_content__await_promise($scope, $scope._.input_promise));
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup = $try;
const $input = ($scope, input) => $input_promise($scope, input.promise);
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D%l", $setup, $input);
