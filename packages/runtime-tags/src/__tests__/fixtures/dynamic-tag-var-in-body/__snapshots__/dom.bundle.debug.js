// tags/child.marko
const $template$1 = "<!><!><div></div>";
const $walks$1 = "b%b b";
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag$1;
function $setup$1($scope) {
	_return($scope, $_return($scope));
}
const $input = ($scope, input) => $input_content($scope, input.content);
const $_return = ($scope) => (html) => _debug_el_read($scope["#div/1"]).innerHTML = html;
_resumed["__tests__/tags/child.marko/fn/$_return#0"] = $_return;
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, /*@__PURE__*/ _debug_return_setup($setup$1), $input);

// template.marko
const $template = "<!><!><!>";
const $walks = "b1c";
const $Child_content__setHtml__script = _script("__tests__/template.marko/effect/setHtml#2", ($scope) => _debug_assert_init($scope._, "setHtml")("Hello World"));
const $Child_content__setHtml = /*@__PURE__*/ _closure_get("setHtml/3", $Child_content__setHtml__script, 0, "__tests__/template.marko/subscribe/setHtml#3");
const $Child_content__setup = $Child_content__setHtml;
const $Child_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", 0, 0, $Child_content__setup);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $Child_content, ($_) => $setHtml);
const $setHtml__closure = /*@__PURE__*/ _closure($Child_content__setHtml);
const $setHtml = _var_resume("__tests__/template.marko/var/setHtml#0", /*@__PURE__*/ _const("setHtml", $setHtml__closure));
function $setup($scope) {
	$dynamicTag($scope, 1 && child_default);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b1c", $setup);
