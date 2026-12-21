// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
function boom(error) {
	throw error;
}
const $catch_content__shown = /*@__PURE__*/ _fill("__tests__/template.marko/fill/shown#4", /*@__PURE__*/ _fill_let("shown/5", ($scope) => _text($scope["#text/1"], $scope.shown)));
const $catch_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$catch_content__shown($scope, $scope.shown + "!");
}));
const $catch_content__setup = $catch_content__setup__script;
const $catch_content__$params = ($scope, err) => $catch_content__shown($scope, err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<button> </button>", " D ", $catch_content__setup, $catch_content__$params);
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_error#0", "input_error/4", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : "ok"));
const $try_content__setup = $try_content__input_error;
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_error($scope, input.error);
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error);
const $input_error = /*@__PURE__*/ _const("input_error", $input_error__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D%l", $setup, $input);
