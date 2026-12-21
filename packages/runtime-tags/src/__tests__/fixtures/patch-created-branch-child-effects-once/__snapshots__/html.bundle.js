// tags/inner.marko
const $template$2 = "<span>inner</span>";
const $setup$2 = [[], ["b0"]];
_shells({ b: "b !b0,<span>inner</span>" });
var inner_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<span>inner</span>");
	_script($scope0_id, "b0", 0);
});

// tags/outer.marko
const $template$1 = $template$2;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("b");
const $setup$1 = [
	[],
	["c0"],
	["a>", $setup$2]
];
_shells({ c: [$setup$1, `;${((_w0) => `/${_w0}&`)("b")};${$template$2}`] });
var outer_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	inner_default({});
	_patch_child_end();
	_script($scope0_id, "c0", 0);
	_scope($scope0_id, { a: _existing_scope($childScope) });
});

// tags/wrap.marko
const $template = "<div><!></div>";
const $setup = [[]];
_shells({ d: "d;D%;<div><!></div>" });
var wrap_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.body, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// template.marko
const $Body_content__walks = "b";
const $Body_content__template = "<b>define</b>";
_shells({
	a6: [[
		[],
		["a7"],
		["a>", $setup$2]
	]],
	a3: "a3 !a4;b%;<em>content</em><!><!>",
	a: "a !a0; D l%;<button> </button><!><!>",
	a16: [[
		["a20"],
		["a2"],
		["a>", $setup$1],
		["b>", [[], ["a10"]]],
		["e>", $setup]
	], `;${/*@__PURE__*/ ((_w0, _w1, _w2) => `/${_w0}&/${_w1}&%b%b/${_w2}&%c`)($walks, $Body_content__walks, "D%l")};${/*@__PURE__*/ ((_w0, _w1, _w2) => `${_w0}${_w1}<!><!>${_w2}<!><!>`)($template$1, $Body_content__template, $template)}`],
	a22: "a22;D ;<i> </i>",
	a23: "a23 !a12,<u>nested</u>",
	a24: "a24,",
	a25: "a25,"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_items = _write_guard($scope0_reason, 4), $sg__input_items = _server_guard($scope0_reason, 4), $cg__input_items = _client_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 3), $ui__input_show__OR__input_tag = _unfilled_if($scope0_reason, 1), $fg__input_items4 = _filled_guard($scope0_reason, 4), $fg__input_nested = _filled_guard($scope0_reason, 5), $cg__input_show = _client_guard($scope0_reason, 3), $fg__input_tag = _filled_guard($scope0_reason, 6), $wi__input_items = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let $input_items__closures;
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	const Body = { content: _content("a9", () => {
		const $scope4_id = _scope_id();
		_scope_reason();
		_html("<b>define</b>");
		_script($scope4_id, "a10", 0);
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_items__closures ||= /* @__PURE__ */ new Set();
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			outer_default({});
			_patch_child_end();
			const $childScope2 = _peek_scope_id($scope1_id, "b", 1);
			Body.content({});
			_patch_child_end();
			_for_of(input.items, (item) => {
				const $scope5_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 4);
				$fg__input_items && _patch_write($scope5_id, "xc", item, !$sg__input_items);
				_html(`<i>${_text_mark($scope5_id, "a", item, $wg__input_items, $scope0_reason, 4)}</i>`);
				_script($scope5_id, "a11", $wg__input_items, $fg__input_items);
				_scope($scope5_id, { c: item });
			}, 0, $scope1_id, "c", 1, 1, 1, 0, 0, "a22", $scope0_reason, 4);
			_if(() => {
				if (input.nested) {
					const $scope6_id = _scope_id();
					_html("<u>nested</u>");
					_script($scope6_id, "a12", 0);
					_write_if($scope0_reason, 5) && _scope($scope6_id, {});
					return 0;
				}
			}, $scope1_id, "d", 1, _write_guard($scope0_reason, 5), 1, 0, 0, ["a23"], $scope0_reason, 5);
			_set_scope_reason(0);
			const $childScope3 = _peek_scope_id($scope1_id, "e", 2);
			wrap_default({ body: attrTag({ content: _content("a3", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html("<em>content</em>");
				_for_of(input.items, (item) => {
					const $scope7_id = _scope_id(), $fg__input_items2 = _filled_guard($scope0_reason, 4);
					$fg__input_items2 && _patch_write($scope7_id, "xb", item, !$sg__input_items);
					_script($scope7_id, "a13", 0, $fg__input_items2);
					_scope($scope7_id, { b: item });
				}, 0, $scope2_id, "a", 1, 1, 1, 0, 0, "a24", $scope0_reason, 4);
				_script($scope2_id, "a4");
				$cg__input_items && _patch_render($scope2_id, "a5");
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_items__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope1_id) }), $cg__input_items && "a5");
			}, $scope1_id, 0) }) });
			_patch_child_end();
			_dynamic_tag($scope1_id, "f", input.tag, {}, 34, _content_resume("a6", () => {
				const $scope3_id = _scope_id();
				_scope_reason();
				const $childScope4 = _peek_scope_id($scope3_id, "a", 3);
				inner_default({});
				_patch_child_end();
				_for_of(input.items, (item) => {
					const $scope8_id = _scope_id(), $fg__input_items3 = _filled_guard($scope0_reason, 4);
					$fg__input_items3 && _patch_write($scope8_id, "xb", item, !$sg__input_items);
					_script($scope8_id, "a14", 0, $fg__input_items3);
					_scope($scope8_id, { b: item });
				}, 0, $scope3_id, "b", 1, 1, 1, 0, 0, "a25", $scope0_reason, 4);
				_script($scope3_id, "a7");
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "a8", $cg__input_items);
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_items__closures, _scope($scope3_id, {
					_: _write_if($scope0_reason, 2) && _scope_with_id($scope1_id),
					a: _existing_scope($childScope4),
					Ck: $wi__input_items && 1
				}), $cg__input_items && "a8");
			}, $scope1_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xg", input.items) && _patch_subscribers($scope0_id, "a21", "g"), { g: input.items }), $scope && { _: $scope($scope0_id) }]), 0, _write_guard($scope0_reason, 6), $scope0_reason, 6);
			_script($scope1_id, "a1");
			_script($scope1_id, "a2");
			$cg__input_items && _patch_render($scope1_id, "a17");
			_client_guard($scope0_reason, 5) && _patch_render($scope1_id, "a18");
			_client_guard($scope0_reason, 6) && _patch_render($scope1_id, "a19");
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope),
				b: _existing_scope($childScope2),
				e: _existing_scope($childScope3)
			});
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["a16"], $scope0_reason, 3);
	_script($scope0_id, "a0");
	$fg__input_items4 && $cg__input_show && _patch_render($scope0_id, "a17", "g");
	$fg__input_nested && $cg__input_show && _patch_render($scope0_id, "a18", "h");
	$fg__input_tag && $cg__input_show && _patch_render($scope0_id, "a19", "i");
	_patch_let($scope0_id, "a15", count);
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_tag || _unfilled_if($scope0_reason, 4)) && input.items,
		h: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 5)) && input.nested,
		i: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 6)) && input.tag,
		j: count,
		k: $wi__input_items && $input_items__closures
	}) || ($fg__input_items4 && $ui__input_show__OR__input_tag && _patch_write($scope0_id, "xg", input.items, !$sg__input_items) && _patch_subscribers($scope0_id, "a21", "g"), $fg__input_nested && $ui__input_show && _patch_write($scope0_id, "xh", input.nested, !_server_guard($scope0_reason, 5)), $fg__input_tag && $ui__input_show && _patch_write($scope0_id, "xi", input.tag, !_server_guard($scope0_reason, 6)));
}, 1);
