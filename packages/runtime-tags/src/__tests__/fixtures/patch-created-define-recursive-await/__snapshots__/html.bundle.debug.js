// tags/wrap.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// tags/tree.marko
const $Tree_content__walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&%c`)("b%c");
const $Tree_content__template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><!>`)($template$2);
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template$1);
const $walks$1 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks$1);
const $setup$1 = [
	[],
	[],
	["#childScope/0>#childScope/0>", $setup$2],
	["#childScope/0>", [[[
		"PatchTryBody:#text/1",
		"__tests__/tags/tree.marko_2*content",
		"__tests__/tags/tree.marko_5*content"
	]]]]
];
_shells({
	"__tests__/tags/tree.marko_5*content": "__tests__/tags/tree.marko_5*content",
	"__tests__/tags/tree.marko_4*content": "__tests__/tags/tree.marko_4*content;D ;<b> </b>",
	"__tests__/tags/tree.marko_3*content": [[
		[],
		[],
		["#childScope/0>#childScope/0>", $setup$2],
		["#childScope/0>", [[[
			"PatchTryBody:#text/1",
			"__tests__/tags/tree.marko_2*content",
			"__tests__/tags/tree.marko_5*content"
		]]]]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks$1)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template$1)}`],
	"__tests__/tags/tree.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/tags/tree.marko_3*content"]]], ";b%;<!><!><!>"],
	"__tests__/tags/tree.marko": [$setup$1, `;${((_w0) => `b/${_w0}&b`)($Tree_content__walks$1)};${((_w0) => `<!>${_w0}<!>`)($Tree_content__template$1)}`]
});
var tree_default = _template("__tests__/tags/tree.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_item = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const Tree = { content: _content("__tests__/tags/tree.marko_1*content", ({ item }) => {
		const $scope1_id = _scope_id();
		const $Tree_content__item_label__closures = new Set();
		const $Tree_content__item_next__closures = new Set();
		const $scope1_reason = _scope_reason(), $cg__item_label = _client_guard($scope1_reason, 0), $wg__item_label = _write_guard($scope1_reason, 0), $uf__item_next = _updates_from($scope1_reason, 1), $cg__item_next = _client_guard($scope1_reason, 1), $wi__item_next = _write_if($scope1_reason, 1), $wi__item_label = _write_if($scope1_reason, 0);
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		wrap_default({ content: _content("__tests__/tags/tree.marko_4*content", () => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			_html(`<b>${_text_mark($scope4_id, "#text/0", item.label, $wg__item_label, $scope1_reason, 0)}</b>`);
			$cg__item_label && _patch_render($scope4_id, "__tests__/tags/tree.marko_4_item_label#1:5/subscribe");
			_subscribe(_unfilled_if($scope1_reason, 0) && $Tree_content__item_label__closures, _scope($scope4_id, { _: $wi__item_label && _scope_with_id($scope1_id) }, "__tests__/tags/tree.marko", "2:4"), $cg__item_label && "__tests__/tags/tree.marko_4_item_label#1:5/subscribe", $wg__item_label);
			$wg__item_label || _resume_branch($scope4_id);
		}, $scope1_id, 0) });
		_patch_child_end();
		_try($scope1_id, "#text/1", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", item.next, (next) => {
				const $scope3_id = _scope_id();
				_set_scope_reason($uf__item_next << 1 | $uf__item_next << 3);
				const $childScope2 = _peek_scope_id($scope3_id, "#childScope/0", 1);
				Tree.content({ item: next });
				_patch_child_end();
				_scope($scope3_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/tags/tree.marko", "4:6");
			}, 1, 0, 0, 0, $scope1_reason, 1);
			$cg__item_next && _patch_render($scope2_id, "__tests__/tags/tree.marko_2_item_next#1:6/subscribe");
			$wi__item_next && _subscribe(_unfilled_if($scope1_reason, 1) && $Tree_content__item_next__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/tree.marko", "3:4"), $cg__item_next && "__tests__/tags/tree.marko_2_item_next#1:6/subscribe", 0);
			$wi__item_next && _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			const $scope5_id = _scope_id();
			_html(".");
		}, 0, "__tests__/tags/tree.marko_5*content", "__tests__/tags/tree.marko_2*content");
		_scope($scope1_id, {
			"ClosureScopes:item_label/7": $wi__item_label && _unfilled_if($scope1_reason, 0) && $Tree_content__item_label__closures,
			"#childScope/0": _existing_scope($childScope),
			"ClosureScopes:item_next/8": $wi__item_next && _unfilled_if($scope1_reason, 1) && $Tree_content__item_next__closures
		}, "__tests__/tags/tree.marko", "1:2");
	}, $scope0_id) };
	_set_scope_reason($uf__input_item << 1 | $uf__input_item << 3);
	const $childScope3 = _peek_scope_id($scope0_id, "#childScope/0", 2);
	Tree.content({ item: input.item });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope3) }, "__tests__/tags/tree.marko", 0);
});

// template.marko
const $Tree_content__walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&%c`)("b%c");
const $Tree_content__template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><!>`)($template$2);
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_6*content": "__tests__/template.marko_6*content",
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content;D ;<em> </em>",
	"__tests__/template.marko_4*content": [[
		[],
		[],
		["#childScope/0>#childScope/0>", $setup$2],
		["#childScope/0>", [[[
			"PatchTryBody:#text/1",
			"__tests__/template.marko_3*content",
			"__tests__/template.marko_6*content"
		]]]]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content__template)}`],
	"__tests__/template.marko_3*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_4*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/0>#childScope/0>", $setup$2],
		["#childScope/0>", [[[
			"PatchTryBody:#text/1",
			"__tests__/template.marko_3*content",
			"__tests__/template.marko_6*content"
		]]]],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}&b`)($Tree_content__walks, $walks$1)};${/*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<!>`)($Tree_content__template, $template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_item = _updates_from($scope0_reason, 1), $ui__input_show2 = _unfilled_if($scope0_reason, 0), $fg__input_item = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const Tree = { content: _content("__tests__/template.marko_2*content", ({ item }) => {
		const $scope2_id = _scope_id(), $ui__input_show = _unfilled_if($scope0_reason, 0);
		const $Tree_content__item_label__closures = new Set();
		const $Tree_content__item_next__closures = new Set();
		const $scope2_reason = _scope_reason(), $cg__item_label = _client_guard($scope2_reason, 0), $wg__item_label = _write_guard($scope2_reason, 0), $uf__item_next = _updates_from($scope2_reason, 1), $cg__item_next = _client_guard($scope2_reason, 1), $wi__item_next = _write_if($scope2_reason, 1), $wi__item_label = _write_if($scope2_reason, 0);
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
		wrap_default({ content: _content("__tests__/template.marko_5*content", () => {
			const $scope5_reason = _scope_reason();
			const $scope5_id = _scope_id();
			_html(`<em>${_text_mark($scope5_id, "#text/0", item.label, $wg__item_label, $scope2_reason, 0)}</em>`);
			$cg__item_label && _patch_render($scope5_id, "__tests__/template.marko_5_item_label#2:5/subscribe");
			_subscribe(_unfilled_if($scope2_reason, 0) && $Tree_content__item_label__closures, _scope($scope5_id, { _: $wi__item_label && _scope_with_id($scope2_id) }, "__tests__/template.marko", "2:4"), $cg__item_label && "__tests__/template.marko_5_item_label#2:5/subscribe", $wg__item_label);
			$wg__item_label || _resume_branch($scope5_id);
		}, $scope2_id, 0) });
		_patch_child_end();
		_try($scope2_id, "#text/1", () => {
			const $scope3_reason = _scope_reason();
			const $scope3_id = _scope_id();
			_await($scope3_id, "#text/0", item.next, (next) => {
				const $scope4_id = _scope_id();
				_set_scope_reason($uf__item_next << 1 | $uf__item_next << 3);
				const $childScope2 = _peek_scope_id($scope4_id, "#childScope/0", 1);
				Tree.content({ item: next });
				_patch_child_end();
				_scope($scope4_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", "4:6");
			}, 1, 0, 0, 0, $scope2_reason, 1);
			$cg__item_next && _patch_render($scope3_id, "__tests__/template.marko_3_item_next#2:6/subscribe");
			$wi__item_next && _subscribe(_unfilled_if($scope2_reason, 1) && $Tree_content__item_next__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "3:4"), $cg__item_next && "__tests__/template.marko_3_item_next#2:6/subscribe", 0);
			$wi__item_next && _resume_branch($scope3_id);
		}, void 0, () => {
			_scope_reason();
			const $scope6_id = _scope_id();
			_html(".");
		}, 0, "__tests__/template.marko_6*content", "__tests__/template.marko_3*content");
		_scope($scope2_id, {
			"ClosureScopes:item_label/7": $wi__item_label && (_unfilled_if($scope2_reason, 0) || $ui__input_show) && $Tree_content__item_label__closures,
			"#childScope/0": _existing_scope($childScope),
			"ClosureScopes:item_next/8": $wi__item_next && (_unfilled_if($scope2_reason, 1) || $ui__input_show) && $Tree_content__item_next__closures
		}, "__tests__/template.marko", "1:2");
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_item << 1 | $uf__input_item << 3);
			const $childScope3 = _peek_scope_id($scope1_id, "#childScope/0", 2);
			Tree.content({ item: input.item });
			_patch_child_end();
			_set_scope_reason($uf__input_item << 1);
			const $childScope4 = _peek_scope_id($scope1_id, "#childScope/1", 3);
			tree_default({ item: input.item });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_item#0:4/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope3),
				"#childScope/1": _existing_scope($childScope4)
			}, "__tests__/template.marko", "8:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	$fg__input_item && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_1_input_item#0:4/setup", "input_item");
	_scope($scope0_id, { input_item: _write_if($scope0_reason, 0) && ($ui__input_show2 || _unfilled_if($scope0_reason, 1)) && input.item }, "__tests__/template.marko", 0, { input_item: ["input.item"] }) || $fg__input_item && $ui__input_show2 && _patch_write($scope0_id, "PatchMarkedWrite:input_item", input.item, !_server_guard($scope0_reason, 1));
}, 1);
