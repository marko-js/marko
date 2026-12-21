// tags/child.marko
const $template$2 = "<div></div>";
const $walks$2 = " b";
function $setup$2($scope) {
	_return($scope, $_return($scope));
}
const $_return = ($scope) => () => (html) => _debug_el_read($scope["#div/0"]).innerHTML = html;
_resumed["__tests__/tags/child.marko/fn/$_return#0"] = $_return;
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$2, " b", /*@__PURE__*/ _debug_return_setup($setup$2));

// tags/thing.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $input_what_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_what = $dynamicTag;
const $input = ($scope, input) => $input_what($scope, input.what);
var thing_default = /*@__PURE__*/ _template("__tests__/tags/thing.marko", $template$1, "b%c", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setHtml_getter = /*@__PURE__*/ _hoist("setHtml", "ClosureScopes:1");
const $what_content__setHtml = /*@__PURE__*/ _const("setHtml", ($scope) => _debug_assert_hoist($scope.setHtml));
const $what_content__setup = ($scope) => {
	$setup$2($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $what_content__setHtml);
};
const $what_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", $template$2, /*@__PURE__*/ ((_w0) => `0${_w0}&`)(" b"), $what_content__setup, 0, "ClosureScopes:1");
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	for (const fn of $setHtml_getter($scope)) {
		fn("Hoist from custom tag");
	}
});
function $setup($scope) {
	$input_what($scope["#childScope/0"], attrTag({ content: $what_content($scope) }));
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
