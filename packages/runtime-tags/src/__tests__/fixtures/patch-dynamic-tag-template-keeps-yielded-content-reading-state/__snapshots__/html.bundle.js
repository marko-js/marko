// tags/keep.marko
_shells({ b: "b !b0; b%;<button>toggle</button><!><!>" });
var keep_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	_write_guard($scope0_reason, 0);
	const $fg__input_items = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "b0");
	$fg__input_items && _patch_render($scope0_id, "b2", "e");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		e: input.items,
		f: open
	}) || $fg__input_items && _patch_write($scope0_id, "xe", input.items, !_server_guard($scope0_reason, 0));
});

// tags/plain.marko
_shells({ d: "d,<p>plain</p>" });
var plain_default = _template("d", (input) => {
	_scope_reason();
	_scope_id();
	_html("<p>plain</p>");
});

// tags/panel.marko
const $template = "<!><!><!>";
function* yields(content) {
	yield content;
}
const $setup$1 = [[]];
_shells({
	c0: "c0",
	c: "c;b%;<!><!><!>"
});
var panel_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_count = _client_guard($scope0_reason, 1), $wg__input_count = _write_guard($scope0_reason, 1), $ui__input_keep = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_count__closures = /* @__PURE__ */ new Set();
	const Body = { content: _content_resume("c0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.count, $wg__input_count, $scope0_reason, 1)}</b>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "c1", $cg__input_count);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_count__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_count && "c1", $wg__input_count);
		$wg__input_count || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.count) && _patch_subscribers($scope0_id, "c3", "d"), { d: input.count })]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 2) ? 0 : input.keep ? keep_default : plain_default, { items: yields(Body) }, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	$ui__input_keep && _patch_write($scope0_id, "wf", Body, 1);
	_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "c2");
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && ($ui__input_keep || _unfilled_if($scope0_reason, 1)) && input.count,
		f: $ui__input_keep && Body,
		h: _write_if($scope0_reason, 1) && $input_count__closures
	}) || _filled_guard($scope0_reason, 1) && $ui__input_keep && _patch_write($scope0_id, "xd", input.count, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "c3", "d");
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button>more</button>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 1;
	_html(`<button>more</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(14 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	panel_default({
		keep: input.keep,
		count
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, {
		f: count,
		b: _existing_scope($childScope)
	});
}, 1);
