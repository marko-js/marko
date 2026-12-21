// tags/child.marko
const $template$1 = "<div></div>";
const $walks$1 = " b";
function $setup$1($scope) {
	_return($scope, $_return($scope));
}
const $_return = ($scope) => () => (html) => _debug_el_read($scope["#div/0"]).innerHTML = html;
_resumed["__tests__/tags/child.marko/fn/$_return#0"] = $_return;
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = "<!><!><hr><!><hr><!><!>";
const $walks = "b%c%c%c";
const $setHtml3_getter = /*@__PURE__*/ _hoist("setHtml3", "BranchScopes:#ul/0", "BranchScopes:#text/2");
const $for_content4__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $for_content4__setHtml);
const $for_content4__setHtml = _var_resume("__tests__/template.marko/var/setHtml3#3", /*@__PURE__*/ _const("setHtml3", ($scope) => _debug_assert_hoist($scope.setHtml3)));
const $for_content4__setup = ($scope) => $for_content4__dynamicTag($scope, 1 && child_default);
const $for_content3__for = /*@__PURE__*/ _for_to_unkeyed("#ul/0", "<!><!><!>", "b1", $for_content4__setup);
const $for_content3__setup = ($scope) => $for_content3__for($scope, [3]);
const $setHtml2_getter = /*@__PURE__*/ _hoist("setHtml2", "BranchScopes:#text/1");
const $for_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $for_content2__setHtml);
const $for_content2__setHtml = _var_resume("__tests__/template.marko/var/setHtml2#2", /*@__PURE__*/ _const("setHtml2", ($scope) => _debug_assert_hoist($scope.setHtml2)));
const $for_content2__setup = ($scope) => $for_content2__dynamicTag($scope, 1 && child_default);
const $setHtml_getter = /*@__PURE__*/ _hoist("setHtml", "BranchScopes:#text/0");
const $for_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $for_content__setHtml);
const $for_content__setHtml = _var_resume("__tests__/template.marko/var/setHtml#1", /*@__PURE__*/ _const("setHtml", ($scope) => _debug_assert_hoist($scope.setHtml)));
const $for_content__setup = ($scope) => $for_content__dynamicTag($scope, 1 && child_default);
const $for = /*@__PURE__*/ _for_to_unkeyed("#text/0", "<!><!><!>", "b1", $for_content__setup);
const $for2 = /*@__PURE__*/ _for_to_unkeyed("#text/1", "<!><!><!>", "b1", $for_content2__setup);
const $to = /*@__PURE__*/ _let("to/3", ($scope) => $for2($scope, [$scope.to]));
const $for3 = /*@__PURE__*/ _for_to_unkeyed("#text/2", "<ul></ul>", " ", $for_content3__setup);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => {
	$setHtml_getter($scope)()("First Only");
	$setHtml2_getter($scope)()("First Only");
	{
		let i = 0;
		for (const fn of $setHtml3_getter($scope)) {
			fn(`All (${i++})`);
		}
	}
});
function $setup($scope) {
	$for($scope, [5]);
	$to($scope, 3);
	$for3($scope, [3]);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
