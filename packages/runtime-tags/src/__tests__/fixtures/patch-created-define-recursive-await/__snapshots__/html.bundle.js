// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $setup$1 = [[]];
_shells({ c: "c;b%;<!><!><!>" });
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_scope($scope0_id, {});
});

// tags/tree.marko
const $Tree_content__walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&%c`)("b%c");
const $Tree_content__template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><!>`)($template$1);
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks$1);
const $setup = [
	[],
	[],
	["a>a>", $setup$1],
	["a>", [[[
		"Tb",
		"b4",
		"b3"
	]]]]
];
_shells({
	b3: "b3",
	b1: "b1;D ;<b> </b>",
	b6: [[
		[],
		[],
		["a>a>", $setup$1],
		["a>", [[[
			"Tb",
			"b4",
			"b3"
		]]]]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks$1)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template$1)}`],
	b4: [[[["Pa", "b6"]]], ";b%;<!><!><!>"],
	b: [$setup, `;${((_w0) => `b/${_w0}&b`)($Tree_content__walks$1)};${((_w0) => `<!>${_w0}<!>`)($Tree_content__template$1)}`]
});
var tree_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_item = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const Tree = { content: _content("b5", ({ item }) => {
		const $scope1_id = _scope_id();
		const $Tree_content__item_label__closures = /* @__PURE__ */ new Set();
		const $Tree_content__item_next__closures = /* @__PURE__ */ new Set();
		const $scope1_reason = _scope_reason(), $cg__item_label = _client_guard($scope1_reason, 0), $wg__item_label = _write_guard($scope1_reason, 0), $uf__item_next = _updates_from($scope1_reason, 1), $cg__item_next = _client_guard($scope1_reason, 1), $wi__item_next = _write_if($scope1_reason, 1), $wi__item_label = _write_if($scope1_reason, 0);
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		wrap_default({ content: _content("b1", () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_html(`<b>${_text_mark($scope4_id, "a", item.label, $wg__item_label, $scope1_reason, 0)}</b>`);
			$cg__item_label && _patch_render($scope4_id, "b0");
			_subscribe(_unfilled_if($scope1_reason, 0) && $Tree_content__item_label__closures, _scope($scope4_id, { _: $wi__item_label && _scope_with_id($scope1_id) }), $cg__item_label && "b0", $wg__item_label);
			$wg__item_label || _resume_branch($scope4_id);
		}, $scope1_id, 0) });
		_patch_child_end();
		_try($scope1_id, "b", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", item.next, (next) => {
				const $scope3_id = _scope_id();
				_set_scope_reason($uf__item_next << 1 | $uf__item_next << 3);
				const $childScope2 = _peek_scope_id($scope3_id, "a", 1);
				Tree.content({ item: next });
				_patch_child_end();
				_scope($scope3_id, { a: _existing_scope($childScope2) });
			}, 1, 0, 0, 0, $scope1_reason, 1);
			$cg__item_next && _patch_render($scope2_id, "b2");
			$wi__item_next && _subscribe(_unfilled_if($scope1_reason, 1) && $Tree_content__item_next__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__item_next && "b2", 0);
			$wi__item_next && _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			_scope_id();
			_html(".");
		}, 0, "b3", "b4");
		_scope($scope1_id, {
			h: $wi__item_label && _unfilled_if($scope1_reason, 0) && $Tree_content__item_label__closures,
			a: _existing_scope($childScope),
			i: $wi__item_next && _unfilled_if($scope1_reason, 1) && $Tree_content__item_next__closures
		});
	}, $scope0_id) };
	_set_scope_reason($uf__input_item << 1 | $uf__input_item << 3);
	const $childScope3 = _peek_scope_id($scope0_id, "a", 2);
	Tree.content({ item: input.item });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope3) });
});

// template.marko
const $Tree_content__walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&%c`)("b%c");
const $Tree_content__template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><!>`)($template$1);
_shells({
	a3: "a3",
	a1: "a1;D ;<em> </em>",
	a8: [[
		[],
		[],
		["a>a>", $setup$1],
		["a>", [[[
			"Tb",
			"a4",
			"a3"
		]]]]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template)}`],
	a4: [[[["Pa", "a8"]]], ";b%;<!><!><!>"],
	a: "a;b%;<!><!><!>",
	a7: [[
		[],
		[],
		["a>a>", $setup$1],
		["a>", [[[
			"Tb",
			"a4",
			"a3"
		]]]],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}&b`)($Tree_content__walks, $walks)};${/*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<!>`)($Tree_content__template, $template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_item = _updates_from($scope0_reason, 1), $ui__input_show2 = _unfilled_if($scope0_reason, 0), $fg__input_item = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const Tree = { content: _content("a5", ({ item }) => {
		const $scope2_id = _scope_id(), $ui__input_show = _unfilled_if($scope0_reason, 0);
		const $Tree_content__item_label__closures = /* @__PURE__ */ new Set();
		const $Tree_content__item_next__closures = /* @__PURE__ */ new Set();
		const $scope2_reason = _scope_reason(), $cg__item_label = _client_guard($scope2_reason, 0), $wg__item_label = _write_guard($scope2_reason, 0), $uf__item_next = _updates_from($scope2_reason, 1), $cg__item_next = _client_guard($scope2_reason, 1), $wi__item_next = _write_if($scope2_reason, 1), $wi__item_label = _write_if($scope2_reason, 0);
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope2_id, "a", 0);
		wrap_default({ content: _content("a1", () => {
			_scope_reason();
			const $scope5_id = _scope_id();
			_html(`<em>${_text_mark($scope5_id, "a", item.label, $wg__item_label, $scope2_reason, 0)}</em>`);
			$cg__item_label && _patch_render($scope5_id, "a0");
			_subscribe(_unfilled_if($scope2_reason, 0) && $Tree_content__item_label__closures, _scope($scope5_id, { _: $wi__item_label && _scope_with_id($scope2_id) }), $cg__item_label && "a0", $wg__item_label);
			$wg__item_label || _resume_branch($scope5_id);
		}, $scope2_id, 0) });
		_patch_child_end();
		_try($scope2_id, "b", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_await($scope3_id, "a", item.next, (next) => {
				const $scope4_id = _scope_id();
				_set_scope_reason($uf__item_next << 1 | $uf__item_next << 3);
				const $childScope2 = _peek_scope_id($scope4_id, "a", 1);
				Tree.content({ item: next });
				_patch_child_end();
				_scope($scope4_id, { a: _existing_scope($childScope2) });
			}, 1, 0, 0, 0, $scope2_reason, 1);
			$cg__item_next && _patch_render($scope3_id, "a2");
			$wi__item_next && _subscribe(_unfilled_if($scope2_reason, 1) && $Tree_content__item_next__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }), $cg__item_next && "a2", 0);
			$wi__item_next && _resume_branch($scope3_id);
		}, void 0, () => {
			_scope_reason();
			_scope_id();
			_html(".");
		}, 0, "a3", "a4");
		_scope($scope2_id, {
			h: $wi__item_label && (_unfilled_if($scope2_reason, 0) || $ui__input_show) && $Tree_content__item_label__closures,
			a: _existing_scope($childScope),
			i: $wi__item_next && (_unfilled_if($scope2_reason, 1) || $ui__input_show) && $Tree_content__item_next__closures
		});
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_item << 1 | $uf__input_item << 3);
			const $childScope3 = _peek_scope_id($scope1_id, "a", 2);
			Tree.content({ item: input.item });
			_patch_child_end();
			_set_scope_reason($uf__input_item << 1);
			const $childScope4 = _peek_scope_id($scope1_id, "b", 3);
			tree_default({ item: input.item });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a6");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope3),
				b: _existing_scope($childScope4)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a7"], $scope0_reason, 0);
	$fg__input_item && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a6", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show2 || _unfilled_if($scope0_reason, 1)) && input.item }) || $fg__input_item && $ui__input_show2 && _patch_write($scope0_id, "xe", input.item, !_server_guard($scope0_reason, 1));
}, 1);
