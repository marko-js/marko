// tags/reveal.marko
const $template$1 = "<!><!><!>";
const $setup$2 = [[]];
_shells({
	c: "c;b%;<!><!><!>",
	c1: "c1;b%;<!><!><!>"
});
var reveal_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "c0");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["c1"], $scope0_reason, 1);
	$fg__input_content && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "c0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.content }) || $fg__input_content && $ui__input_show && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2));
});

// tags/list.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b0: "b0;b%;<!><!><!>"
});
var list_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of(input.item, (item) => {
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 0) ? 0 : item.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
		_write_if($scope0_reason, 0) && _scope($scope1_id, {});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b0", $scope0_reason, 0);
	_scope($scope0_id, {});
});

// template.marko
const $Box_content__walks = " c";
const $Box_content__template = "<style></style><div class=box></div>";
const $setup = [
	[],
	[],
	["d>", $setup$2],
	["e>", $setup$1]
];
_shells({
	a8: "a8 Q=a; ;<style></style><div class=item></div>",
	a9: "a9 Q=a; ;<style></style><div class=content></div>",
	a: [$setup, `;${((_w0, _w1) => `b%b%b%b/${_w0}&/${_w1}&b`)("b%c", "b%c")};${((_w0, _w1) => `<!><!><!><!>${_w0}${_w1}<!>`)($template$1, $template)}`],
	a7: "a7 Q=a; ;<style></style><div class=row></div>",
	a10: "a10 Q=a; ;<style></style><div class=selected></div>",
	a11: `a11 a>Q=a;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Box_content__walks)};${$Box_content__template}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_color = _client_guard($scope0_reason, 4), $wi__input_color = _write_if($scope0_reason, 4), $wg__input_color = _write_guard($scope0_reason, 4), $uf__input_show = _updates_from($scope0_reason, 7), $ui__input_rows__OR__input_show = _unfilled_if($scope0_reason, 0), $ui__input_items = _unfilled_if($scope0_reason, 5), $fg__input_color = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 7), $fg__input_selected = _filled_guard($scope0_reason, 6);
	const $scope0_id = _scope_id();
	const $input_color__closures = /* @__PURE__ */ new Set();
	const Box = { content: _content("a5", ({ color }) => {
		const $scope5_id = _scope_id();
		const $scope5_reason = _scope_reason();
		_html(`${_style_html(`${_escape_style_value(color, $scope5_id, "a", "--M_a0", $scope5_reason, 0)};`)}${_el_mark($scope5_id, "a", _write_guard($scope5_reason, 0))}<div class=box></div>`);
		_scope($scope5_id, {});
	}, $scope0_id) };
	_for_of(input.rows, () => {
		const $scope1_id = _scope_id();
		_html(`${_style_html(`${_escape_style_value(input.color, $scope1_id, "a", "--M_a1", $scope0_reason, 4)};`)}${_el_mark($scope1_id, "a", $wg__input_color)}<div class=row></div>`);
		$cg__input_color && _patch_render($scope1_id, "a6");
		_scope($scope1_id, { _: $wi__input_color && _scope_with_id($scope0_id) });
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "a7", $scope0_reason, 3);
	_for_of(input.items, (item) => {
		const $scope2_id = _scope_id();
		_html(`${_style_html(`${_escape_style_value(input.selected === item.id ? "red" : "blue", $scope2_id, "a", "--M_a2", $scope0_reason, 2)};`)}${_el_mark($scope2_id, "a", _write_guard($scope0_reason, 2))}<div class=selected></div>`);
		_client_guard($scope0_reason, 6) && _patch_render($scope2_id, "a12");
		_scope($scope2_id, {
			M: _unfilled_if($scope0_reason, 6) && item?.id,
			_: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id)
		});
	}, "id", $scope0_id, "b", 1, 1, 1, 0, 0, "a10", $scope0_reason, 5);
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 4) << 1);
			const $childScope = _peek_scope_id($scope3_id, "a", 0);
			Box.content({ color: input.color });
			_patch_child_end();
			$cg__input_color && _patch_render($scope3_id, "a13");
			_scope($scope3_id, {
				_: $wi__input_color && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 7), 1, 0, 0, ["a11"], $scope0_reason, 7);
	_set_scope_reason($uf__input_show << 1 | $uf__input_show << 3);
	const $childScope2 = _peek_scope_id($scope0_id, "d", 1);
	reveal_default({
		show: input.show,
		content: _content_resume("a9", () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_html(`${_style_html(`${_escape_style_value(input.color, $scope4_id, "a", "--M_a3", $scope0_reason, 4)};`)}${_el_mark($scope4_id, "a", $wg__input_color)}<div class=content></div>`);
			$cg__input_color && _patch_render($scope4_id, "a14");
			_subscribe(_unfilled_if($scope0_reason, 4) && $input_color__closures, _scope($scope4_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_color && "a14", $wg__input_color);
			$wg__input_color || _resume_branch($scope4_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 8) << 1);
	let $item;
	forOf(input.colors, (color) => $item = attrTags($item, { content: _content("a8", () => {
		_scope_reason();
		const $scope6_id = _scope_id();
		_html(`${_style_html(`${_escape_style_value(color, $scope6_id, "a", "--M_a4", 4, 0)};`)}${_el_mark($scope6_id, "a")}<div class=item></div>`);
		_scope($scope6_id, {});
	}, $scope0_id, 0) }));
	const $childScope3 = _peek_scope_id($scope0_id, "e", 2);
	list_default({ item: $item });
	_patch_child_end();
	$fg__input_color && _client_guard($scope0_reason, 3) && _patch_render($scope0_id, "a6", "i");
	$fg__input_color && $cg__input_show && _patch_render($scope0_id, "a13", "i");
	$fg__input_selected && _client_guard($scope0_reason, 5) && _patch_render($scope0_id, "a12", "k");
	_scope($scope0_id, {
		i: _write_if($scope0_reason, 0) && ($ui__input_rows__OR__input_show || _unfilled_if($scope0_reason, 4)) && input.color,
		k: _write_if($scope0_reason, 5) && ($ui__input_items || _unfilled_if($scope0_reason, 6)) && input.selected,
		n: $wi__input_color && $input_color__closures,
		d: _existing_scope($childScope2),
		e: _existing_scope($childScope3)
	}) || ($fg__input_color && $ui__input_rows__OR__input_show && _patch_write($scope0_id, "xi", input.color, !_server_guard($scope0_reason, 4)) && $cg__input_show && _patch_subscribers($scope0_id, "a15", "i"), $fg__input_selected && $ui__input_items && _patch_write($scope0_id, "xk", input.selected, !_server_guard($scope0_reason, 6)));
}, 1);
