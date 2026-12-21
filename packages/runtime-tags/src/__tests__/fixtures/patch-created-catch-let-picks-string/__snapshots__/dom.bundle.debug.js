// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}</main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("b%c");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_error = ($scope, input_error) => $input_error$1($scope["#childScope/0"], input_error);
const $input_start = ($scope, input_start) => $input_start$1($scope["#childScope/0"], input_start);
const $input = ($scope, input) => {
	$input_error($scope, input.error);
	$input_start($scope, input.start);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/pick-panel.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(error) {
	throw error;
}
const $if_content__pick = /*@__PURE__*/ _register("__tests__/tags/pick-panel.marko/setup/pick#9", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.pick)));
const $if_content__setup = $if_content__pick;
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/pick-panel.marko/subscribe/input_error#3", "input_error/7", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : "ok"));
const $try_content__setup = $try_content__input_error;
const $catch_content__pick = /*@__PURE__*/ _const("pick", $if_content__pick);
const $catch_content__flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("__tests__/tags/pick-panel.marko/setup/flip+one+two#6", 5, ($scope) => $catch_content__pick($scope, $scope.flip ? $scope.two : $scope.one), 2);
const $catch_content__flip = /*@__PURE__*/ _fill("__tests__/tags/pick-panel.marko/fill/flip#4", /*@__PURE__*/ _fill_let("flip/2", $catch_content__flip__OR__one__OR__two));
const $catch_content__input_start = /*@__PURE__*/ _closure_get_setup("__tests__/tags/pick-panel.marko/subscribe/input_start#2", "input_start/6", ($scope) => $catch_content__flip($scope, $scope._.input_start), 0, "__tests__/tags/pick-panel.marko/subscribers/input_start#5", 0);
const $catch_content__one = /*@__PURE__*/ _const("one", $catch_content__flip__OR__one__OR__two);
const $catch_content__two = /*@__PURE__*/ _const("two", $catch_content__flip__OR__one__OR__two);
const $catch_content__setup__script = _script("__tests__/tags/pick-panel.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$catch_content__flip($scope, false);
}));
const $catch_content__setup = ($scope) => {
	$catch_content__input_start($scope);
	$catch_content__on($scope);
	$catch_content__one($scope, "one");
	$catch_content__two($scope, "two");
	$catch_content__setup__script($scope);
};
const $catch_content__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content__setup);
const $catch_content__on = /*@__PURE__*/ _closure_get("on/8", ($scope) => $catch_content__if($scope, $scope._.on ? 0 : 1));
const $catch_content = _content_resume("__tests__/tags/pick-panel.marko/content#0", "<!><!><button>flip</button>", "b%b ", $catch_content__setup);
const $on = /*@__PURE__*/ _const("on");
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
function $setup($scope) {
	$on($scope, true);
	$try($scope);
}
const $input = ($scope, input) => {
	$input_start($scope, input.start);
	$input_error($scope, input.error);
};
const $input_start__closure = /*@__PURE__*/ _closure($catch_content__input_start);
const $input_start = /*@__PURE__*/ _const("input_start", $input_start__closure);
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error);
const $input_error = /*@__PURE__*/ _const("input_error", $input_error__closure);
var pick_panel_default = /*@__PURE__*/ _template("__tests__/tags/pick-panel.marko", $template, "b%c", $setup, $input);
