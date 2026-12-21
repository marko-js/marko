// tags/card.marko
_shells({ b: "b !b0; b%;<button id=toggle>toggle</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button id=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "b2");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "b0");
	$fg__input_content && _patch_render($scope0_id, "b2", "e");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		e: input.content,
		f: open
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// tags/heading.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	c0: "c0;b%;depth <!>",
	c: "c;b%;<!><!><!>"
});
var heading_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_depth = _client_guard($scope0_reason, 2), $wg__input_depth = _write_guard($scope0_reason, 2), $ui__input_type = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_depth__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", input.type, {}, 2, _content_resume("c0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`depth ${_text_mark($scope1_id, "a", input.depth, $wg__input_depth * 2, $scope0_reason, 2)}`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "c1", $cg__input_depth);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_depth__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_depth && "c1", $wg__input_depth);
		$wg__input_depth || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.depth) && _patch_subscribers($scope0_id, "c2", "e"), { e: input.depth })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_type || _unfilled_if($scope0_reason, 2)) && input.depth,
		f: _write_if($scope0_reason, 2) && $input_depth__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_type && _patch_write($scope0_id, "xe", input.depth, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "c2", "e");
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_depth = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_depth << 1 | $uf__input_depth << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	heading_default({
		type: card_default,
		depth: input.depth
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
