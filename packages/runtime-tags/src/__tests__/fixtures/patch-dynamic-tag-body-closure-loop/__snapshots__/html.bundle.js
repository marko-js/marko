// tags/card.marko
_shells({ b: "b !b0; b%;<button id=toggle>toggle</button><!><!>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button id=toggle>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "b0");
	$fg__input_content && _patch_render($scope0_id, "b2", "e");
	_patch_let($scope0_id, "b1", open);
	_scope($scope0_id, {
		e: input.content,
		f: open
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// tags/list.marko
const $template$1 = "<!><!><!>";
const $setup$2 = [[]];
_shells({
	d: "d;b%;<!><!><!>",
	d0: "d0;b%;<!><!><!>"
});
var list_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of(input.item, (item) => {
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 0) ? 0 : item.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
		_write_if($scope0_reason, 0) && _scope($scope1_id, {});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "d0", $scope0_reason, 0);
	_scope($scope0_id, {});
});

// tags/heading.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$1 = [
	[],
	[],
	["a>", $setup$2]
];
_shells({
	c2: "c2;b%c%;item <!> of <!>",
	c0: "c0;b%;<!><!><!>",
	c: [$setup$1, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var heading_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_n = _client_guard($scope0_reason, 1), $wi__input_n__OR__input_type = _write_if($scope0_reason, 0), $cg__input_type = _client_guard($scope0_reason, 2), $wg__input_type = _write_guard($scope0_reason, 2), $ui__input_n = _unfilled_if($scope0_reason, 1), $ui__input_type2 = _unfilled_if($scope0_reason, 2), $wi__input_n = _write_if($scope0_reason, 1), $wi__input_type = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_n__closures = /* @__PURE__ */ new Set();
	const $input_type__closures = /* @__PURE__ */ new Set();
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
	let $item;
	forUntil(input.n, 0, 1, (i) => $item = attrTags($item, { content: _content("c0", () => {
		const $scope1_reason = _scope_reason(), $wi__i = _write_if($scope1_reason, 0);
		const $scope1_id = _scope_id(), $scope1_page = _page_render(), $ui__input_type = _unfilled_if($scope0_reason, 2);
		const $item_content__i__closures = /* @__PURE__ */ new Set();
		$ui__input_type && _patch_write($scope1_id, "xb", i) && _patch_subscribers($scope1_id, "c7", "b");
		_dynamic_tag($scope1_id, "a", input.type, {}, 2, _content_resume("c2", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_html(`item ${_text_mark($scope2_id, "a", i, 2, 4, 0)} of ${_text_mark($scope2_id, "b", input.n, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "c3", $cg__input_n);
			_unfilled_if() && _patch_subscribe($scope2_id, "c4");
			_subscribe(_unfilled_if() && $wi__i && $item_content__i__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_n__closures, _scope($scope2_id, { _: ($wi__input_n__OR__input_type || $wi__i) && _scope_with_id($scope1_id) }), $cg__input_n && "c3"), "c4");
		}, $scope1_id, ($scope) => [$scope && ($scope1_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.n) && _patch_subscribers($scope0_id, "c6", "d"), { d: input.n }), $scope && ($scope1_page || _patch_write($scope1_id, "xb", i) && _patch_subscribers($scope1_id, "c7", "b"), {
			b: i,
			_: $scope($scope0_id)
		})]), 0, $wg__input_type, $scope0_reason, 2);
		$cg__input_type && _patch_render($scope1_id, "c1");
		($wi__input_n__OR__input_type || $wi__i) && _subscribe($ui__input_type && $input_type__closures, _scope($scope1_id, {
			b: $ui__input_type && i,
			_: $wi__input_n__OR__input_type && _scope_with_id($scope0_id),
			h: $wi__i && $item_content__i__closures
		}), $cg__input_type && "c1", $wg__input_type);
		$wg__input_type || ($wi__input_n__OR__input_type || $wi__i) && _resume_branch($scope1_id);
	}, $scope0_id, 0) }));
	const $childScope = _peek_scope_id($scope0_id, "a", 1);
	list_default({ item: $item });
	_patch_child_end();
	_scope($scope0_id, {
		d: $wi__input_type && ($ui__input_type2 || $ui__input_n) && input.n,
		e: $wi__input_n && ($ui__input_n || $ui__input_type2) && input.type,
		f: $wi__input_n && $input_n__closures,
		g: $wi__input_type && $input_type__closures,
		a: _existing_scope($childScope)
	}) || (_filled_guard($scope0_reason, 1) && $ui__input_type2 && _patch_write($scope0_id, "xd", input.n, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "c6", "d"), _filled_guard($scope0_reason, 2) && $ui__input_n && _patch_write($scope0_id, "xe", input.type, !_server_guard($scope0_reason, 2)) && $cg__input_n && _patch_subscribers($scope0_id, "c5", "e"));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)($walks)};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_n = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_n << 1 | $uf__input_n << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	heading_default({
		type: card_default,
		n: input.n
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
