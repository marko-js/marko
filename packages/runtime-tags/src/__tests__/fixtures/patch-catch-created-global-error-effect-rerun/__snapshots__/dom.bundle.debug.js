// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(message) {
	throw new Error(message);
}
const $catch_content__setup__$global_label = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_label#4", ($scope) => _text($scope["#text/0"], $scope.$global.label), "label");
const $catch_content__setup = $catch_content__setup__$global_label;
const $catch_content__err__$global_label__script = _fill_global_resume("__tests__/template.marko/effect/err#2", /*@__PURE__*/ _global_or(3, _script_patch("__tests__/template.marko/effect/err#2", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", _debug_global_read($scope.$global, "label"), String($scope.err));
})), "label");
const $catch_content__err__$global_label = $catch_content__err__$global_label__script;
const $catch_content__err = /*@__PURE__*/ _const("err", $catch_content__err__$global_label);
const $catch_content__$params = $catch_content__err;
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<em> </em>", "D ", $catch_content__setup, $catch_content__$params);
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_error#0", "input_error/4", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : "ok"));
const $try_content__setup = $try_content__input_error;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_error($scope, input.error);
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error);
const $input_error = /*@__PURE__*/ _const("input_error", $input_error__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
