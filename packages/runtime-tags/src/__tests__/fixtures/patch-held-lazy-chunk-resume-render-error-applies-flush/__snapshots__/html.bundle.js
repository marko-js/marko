// child.marko
const $template = "<div><!></div>";
const $setup$1 = [[]];
_shells({ a: "a;D%;<div><!></div>" });
var child_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// template.marko
function check(count) {
	if (count === 1) throw new Error("count is 1");
	return count;
}
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush, "_a");
const $setup = [
	[],
	["b3"],
	["c>", $setup$1]
];
_shells({
	b2: "b2 b1;D lD ;<b> </b><i> </i>",
	b: [$setup, `;${((_w0) => ` b%b/${_w0}&b`)("D%l")};${((_w0) => `<button>+</button><!>${_w0}<!>`)($template)}`]
});
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $count__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>+</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "c", 0);
	$Child_withLoadAssets({ content: _content("b2", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<b>${_text_mark($scope1_id, "a", check(count))}</b><i>${_text_mark($scope1_id, "b", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
		$cg__input_label && _patch_render($scope1_id, "b0");
		_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "b0"), "b1");
	}, $scope0_id, 0) });
	_patch_child_end();
	_script($scope0_id, "b3");
	_patch_let($scope0_id, "b4", count);
	_scope($scope0_id, {
		g: count,
		h: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_label__closures,
		i: $count__closures,
		c: _existing_scope($childScope)
	});
}, 1);
