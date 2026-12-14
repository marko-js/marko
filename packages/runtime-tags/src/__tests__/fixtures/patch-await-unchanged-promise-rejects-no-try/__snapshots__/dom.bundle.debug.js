// template.marko
const $template = "<h1> </h1><!><!>";
const $walks = "D l%c";
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $input_title = ($scope, input_title) => _text($scope["#text/0"], input_title);
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<p> </p>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
function $setup($scope) {
	$await_content($scope);
	$await_promise($scope, globalThis.__AWAIT_FAILS__ ? rejectAfter(new Error("nope")) : resolveAfter("ok"));
}
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
