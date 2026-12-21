// tags/child.marko
const $template$1 = "<!><!><div></div>";
const $walks$1 = "b%b b";
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
function $setup$1($scope) {
	_return($scope, $_return($scope));
}
const $input = ($scope, input) => $input_content($scope, input.content);
const $_return = ($scope) => () => (html) => _debug_el_read($scope["#div/1"]).innerHTML = html;
_resumed["__tests__/tags/child.marko/fn/$_return#0"] = $_return;
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, /*@__PURE__*/ _debug_return_setup($setup$1), $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b0${_w0}&`)($walks$1);
const $child_content__setHtml__script = _script("__tests__/template.marko/effect/setHtml#1", ($scope) => _debug_assert_init($scope._, "setHtml")("Hello world"));
const $child_content__setHtml = /*@__PURE__*/ _closure_get("setHtml/3", $child_content__setHtml__script);
const $child_content__setup = $child_content__setHtml;
const $child_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", 0, 0, $child_content__setup);
const $setHtml = /*@__PURE__*/ _const("setHtml");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_content_direct($scope["#childScope/0"], $child_content($scope));
	_var($scope, "#childScope/0", $setHtml);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
