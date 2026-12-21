// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks$1), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// tags/result.marko
const $template = "<button>next</button><!><!>";
const $walks = " b%c";
function load(id) {
	const error = new Error(id);
	return typeof document === "undefined" ? new Promise((_, reject) => setImmediate(() => setImmediate(() => reject(error)))) : Promise.reject(error);
}
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $catch_content__$params = ($scope, error) => _text($scope["#text/0"], error?.message);
const $catch_content = _content_resume("__tests__/tags/result.marko/content#2", "caught <!>", "b%", 0, $catch_content__$params);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__id = /*@__PURE__*/ _closure_get_setup("__tests__/tags/result.marko/subscribe/id#1", "id/3", ($scope) => $try_content__await_promise($scope, load($scope._.id)));
const $try_content__setup = ($scope) => {
	$try_content__id($scope);
	$await_content($scope);
};
const $id__closure = /*@__PURE__*/ _closure($try_content__id);
const $id = /*@__PURE__*/ _fill("__tests__/tags/result.marko/fill/id#3", /*@__PURE__*/ _fill_let("id/2", $id__closure));
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/tags/result.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$id($scope, "next");
}));
function $setup($scope) {
	$id($scope, "first");
	$try($scope);
	$setup__script($scope);
}
var result_default = /*@__PURE__*/ _template("__tests__/tags/result.marko", $template, $walks, $setup);
