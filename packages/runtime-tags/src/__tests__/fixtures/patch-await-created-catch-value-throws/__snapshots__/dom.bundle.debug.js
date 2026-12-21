// tags/result.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function show(value) {
	if (!value) throw new Error("missing result");
	return value;
}
const $await_content__$params = ($scope, item) => _text($scope["#text/0"], show(item));
const $catch_content__$params = ($scope, error) => _text($scope["#text/0"], error?.message);
const $catch_content = _content_resume("__tests__/tags/result.marko/content#1", "caught <!>", "b%", 0, $catch_content__$params);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/tags/result.marko/subscribe/input_promise#0", "input_promise/4", ($scope) => $try_content__await_promise($scope, $scope._.input_promise));
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup$1 = $try;
const $input$1 = ($scope, input) => $input_promise$1($scope, input.promise);
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise$1 = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var result_default = /*@__PURE__*/ _template("__tests__/tags/result.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button>clear</button><!><!>";
const $walks = " b%c";
const $if_content__value = /*@__PURE__*/ _register("__tests__/template.marko/setup/value#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.value)));
const $if_content__setup = ($scope) => {
	$if_content__value._($scope);
	$setup$1($scope["#childScope/0"]);
};
const $value = /*@__PURE__*/ _fill("__tests__/template.marko/fill/value#1", /*@__PURE__*/ _fill_let("value/6", $if_content__value));
const $input_promise = $value;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$value($scope, Promise.resolve(null));
}));
const $setup = $setup__script;
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
