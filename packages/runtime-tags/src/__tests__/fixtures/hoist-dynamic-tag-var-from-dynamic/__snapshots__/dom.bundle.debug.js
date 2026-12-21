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
const $template$1 = "<!><!><!><!>";
const $walks$1 = "b%b%c";
const $setup$1 = ($_) => {};
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $dynamicTag2$1 = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_content = ($scope, input_content) => {
	$dynamicTag$1($scope, input_content);
	$dynamicTag2$1($scope, input_content);
};
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var thing_default = /*@__PURE__*/ _template("__tests__/tags/thing.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&%b%c`)($walks$1);
const $setHtml3_getter = /*@__PURE__*/ _hoist("setHtml3", "ClosureScopes:4");
const $inputshowsectionnull_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $inputshowsectionnull_content__setHtml);
const $inputshowsectionnull_content__setHtml = _var_resume("__tests__/template.marko/var/setHtml3#6", /*@__PURE__*/ _const("setHtml3", ($scope) => _debug_assert_hoist($scope.setHtml3)));
const $inputshowsectionnull_content__setup = ($scope) => $inputshowsectionnull_content__dynamicTag($scope, 1 && child_default);
const $inputshowsectionnull_content = /*@__PURE__*/ _content("__tests__/template.marko/content#7", "<!><!><!>", "b1", $inputshowsectionnull_content__setup, 0, "ClosureScopes:4");
const $setHtml2_getter = /*@__PURE__*/ _hoist("setHtml2", "ClosureScopes:3", "ClosureScopes:2");
const $thing_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $thing_content2__setHtml);
const $thing_content2__setHtml = _var_resume("__tests__/template.marko/var/setHtml2#4", /*@__PURE__*/ _const("setHtml2", ($scope) => _debug_assert_hoist($scope.setHtml2)));
const $thing_content2__setup = ($scope) => $thing_content2__dynamicTag($scope, 1 && child_default);
const $thing_content2 = /*@__PURE__*/ _content("__tests__/template.marko/content#5", "<!><!><!>", "b1", $thing_content2__setup, 0, "ClosureScopes:3");
const $inputshowThingnull_content__setup = ($scope) => $input_content($scope["#childScope/0"], $thing_content2($scope));
const $inputshowThingnull_content = /*@__PURE__*/ _content("__tests__/template.marko/content#3", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1), $inputshowThingnull_content__setup, 0, "ClosureScopes:2");
const $setHtml_getter = /*@__PURE__*/ _hoist("setHtml", "ClosureScopes:1");
const $thing_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $thing_content__setHtml);
const $thing_content__setHtml = _var_resume("__tests__/template.marko/var/setHtml#1", /*@__PURE__*/ _const("setHtml", ($scope) => _debug_assert_hoist($scope.setHtml)));
const $thing_content__setup = ($scope) => $thing_content__dynamicTag($scope, 1 && child_default);
const $thing_content = /*@__PURE__*/ _content("__tests__/template.marko/content#2", "<!><!><!>", "b1", $thing_content__setup, 0, "ClosureScopes:1");
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	for (const fn of $setHtml_getter($scope)) {
		fn("Hoist from custom tag");
	}
	$setHtml2_getter($scope)()("Hoist from dynamic tag");
	$setHtml3_getter($scope)()("Hoist from dynamic tag");
});
function $setup($scope) {
	$input_content($scope["#childScope/0"], $thing_content($scope));
	$setup__script($scope);
}
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1", $inputshowThingnull_content);
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag("#text/2", $inputshowsectionnull_content);
const $input_show = ($scope, input_show) => {
	$dynamicTag($scope, input_show ? thing_default : null);
	$dynamicTag2($scope, input_show ? "section" : null);
};
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
