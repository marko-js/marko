// v:template.marko.css
var v_template_marko_default = "\n    .box { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19tag-19dynamic-19closures-1btemplate-1amarko_0); }\n  ";

// v:template.marko.1.css
var v_template_marko_1_default = "\n    .row { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19tag-19dynamic-19closures-1btemplate-1amarko_1); }\n  ";

// v:template.marko.2.css
var v_template_marko_2_default = "\n    .selected { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19tag-19dynamic-19closures-1btemplate-1amarko_2); }\n  ";

// v:template.marko.3.css
var v_template_marko_3_default = "\n    .content { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19tag-19dynamic-19closures-1btemplate-1amarko_3); }\n  ";

// tags/reveal.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = [[]];
_shells({
	"__tests__/tags/reveal.marko": "__tests__/tags/reveal.marko;b%;<!><!><!>",
	"__tests__/tags/reveal.marko_1*shell": "__tests__/tags/reveal.marko_1*shell;b%;<!><!><!>"
});
var reveal_default = _template("__tests__/tags/reveal.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/tags/reveal.marko_1_input_content#0:4/setup");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }, "__tests__/tags/reveal.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/tags/reveal.marko_1*shell"], $scope0_reason, 1);
	$fg__input_content && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/tags/reveal.marko_1_input_content#0:4/setup", "input_content");
	_scope($scope0_id, { input_content: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.content }, "__tests__/tags/reveal.marko", 0, { input_content: ["input.content"] }) || $fg__input_content && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2));
});

// v:template.marko.4.css
var v_template_marko_4_default = "\n        .item { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19tag-19dynamic-19closures-1btemplate-1amarko_4); }\n      ";

// tags/list.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/list.marko": "__tests__/tags/list.marko;b%;<!><!><!>",
	"__tests__/tags/list.marko_1*shell": "__tests__/tags/list.marko_1*shell;b%;<!><!><!>"
});
var list_default = _template("__tests__/tags/list.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of(input.item, (item) => {
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : item.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
		_write_if($scope0_reason, 0) && _scope($scope1_id, {}, "__tests__/tags/list.marko", "1:2");
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/list.marko_1*shell", $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/tags/list.marko", 0);
});

// template.marko
const $Box_content__walks = " c";
const $Box_content__template = "<style></style><div class=box></div>";
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!><!><!><!>${_w0}${_w1}<!>`)($template$2, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `b%b%b%b/${_w0}&/${_w1}&b`)("b%c", "b%c");
const $setup = [
	[],
	[],
	["#childScope/3>", $setup$2],
	["#childScope/4>", $setup$1]
];
_shells({
	"__tests__/template.marko_6*content": "__tests__/template.marko_6*content PatchStyleShell:=#style/0; ;<style></style><div class=item></div>",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content PatchStyleShell:=#style/0; ;<style></style><div class=content></div>",
	"__tests__/template.marko": [$setup, `;${((_w0, _w1) => `b%b%b%b/${_w0}&/${_w1}&b`)("b%c", "b%c")};${((_w0, _w1) => `<!><!><!><!>${_w0}${_w1}<!>`)($template$2, $template$1)}`],
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell PatchStyleShell:=#style/0; ;<style></style><div class=row></div>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell PatchStyleShell:=#style/0; ;<style></style><div class=selected></div>",
	"__tests__/template.marko_3*shell": `__tests__/template.marko_3*shell #childScope/0>PatchStyleShell:=#style/0;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Box_content__walks)};${$Box_content__template}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_color = _client_guard($scope0_reason, 4), $wi__input_color = _write_if($scope0_reason, 4), $wg__input_color = _write_guard($scope0_reason, 4), $uf__input_show = _updates_from($scope0_reason, 7), $ui__input_rows__OR__input_show = _unfilled_if($scope0_reason, 0), $ui__input_items = _unfilled_if($scope0_reason, 5), $fg__input_color = _filled_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 7), $fg__input_selected = _filled_guard($scope0_reason, 6);
	const $scope0_id = _scope_id();
	const $input_color__closures = new Set();
	const Box = { content: _content("__tests__/template.marko_5*content", ({ color }) => {
		const $scope5_id = _scope_id();
		const $scope5_reason = _scope_reason();
		_html(`${_style_html(`${_escape_style_value(color, $scope5_id, "#style/0", "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19tag-19dynamic-19closures-1btemplate-1amarko_0", $scope5_reason, 0)};`)}${_el_mark($scope5_id, "#style/0", _write_guard($scope5_reason, 0))}<div class=box></div>`);
		_scope($scope5_id, {}, "__tests__/template.marko", "1:2");
	}, $scope0_id) };
	_for_of(input.rows, () => {
		const $scope1_id = _scope_id();
		_html(`${_style_html(`${_escape_style_value(input.color, $scope1_id, "#style/0", "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19tag-19dynamic-19closures-1btemplate-1amarko_1", $scope0_reason, 4)};`)}${_el_mark($scope1_id, "#style/0", $wg__input_color)}<div class=row></div>`);
		$cg__input_color && _patch_render($scope1_id, "__tests__/template.marko_1_input_color#0:8/setup");
		_scope($scope1_id, { _: $wi__input_color && _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:2");
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 3);
	_for_of(input.items, (item) => {
		const $scope2_id = _scope_id();
		_html(`${_style_html(`${_escape_style_value(input.selected === item.id ? "red" : "blue", $scope2_id, "#style/0", "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19tag-19dynamic-19closures-1btemplate-1amarko_2", $scope0_reason, 2)};`)}${_el_mark($scope2_id, "#style/0", _write_guard($scope0_reason, 2))}<div class=selected></div>`);
		_client_guard($scope0_reason, 6) && _patch_render($scope2_id, "__tests__/template.marko_2_input_selected#0:10/setup");
		_scope($scope2_id, {
			"#LoopKey": _unfilled_if($scope0_reason, 6) && item?.id,
			_: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "15:2", { "#LoopKey": ["item.id", "15:6"] });
	}, "id", $scope0_id, "#text/1", 1, 1, 1, 0, 0, "__tests__/template.marko_2*shell", $scope0_reason, 5);
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 4) << 1);
			const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0);
			Box.content({ color: input.color });
			_patch_child_end();
			$cg__input_color && _patch_render($scope3_id, "__tests__/template.marko_3_input_color#0:8/setup");
			_scope($scope3_id, {
				_: $wi__input_color && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "22:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 7), 1, 0, 0, ["__tests__/template.marko_3*shell"], $scope0_reason, 7);
	_set_scope_reason($uf__input_show << 1 | $uf__input_show << 3);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/3", 1);
	reveal_default({
		show: input.show,
		content: _content_resume("__tests__/template.marko_4*content", () => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			_html(`${_style_html(`${_escape_style_value(input.color, $scope4_id, "#style/0", "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19tag-19dynamic-19closures-1btemplate-1amarko_3", $scope0_reason, 4)};`)}${_el_mark($scope4_id, "#style/0", $wg__input_color)}<div class=content></div>`);
			$cg__input_color && _patch_render($scope4_id, "__tests__/template.marko_4_input_color#0:8/subscribe");
			_subscribe(_unfilled_if($scope0_reason, 4) && $input_color__closures, _scope($scope4_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "26:2"), $cg__input_color && "__tests__/template.marko_4_input_color#0:8/subscribe", $wg__input_color);
			$wg__input_color || _resume_branch($scope4_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 8) << 1);
	let $item;
	forOf(input.colors, (color) => $item = attrTags($item, { content: _content("__tests__/template.marko_6*content", () => {
		const $scope6_reason = _scope_reason();
		const $scope6_id = _scope_id();
		_html(`${_style_html(`${_escape_style_value(color, $scope6_id, "#style/0", "--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19tag-19dynamic-19closures-1btemplate-1amarko_4", 4, 0)};`)}${_el_mark($scope6_id, "#style/0")}<div class=item></div>`);
		_scope($scope6_id, {}, "__tests__/template.marko", "35:6");
	}, $scope0_id, 0) }));
	const $childScope3 = _peek_scope_id($scope0_id, "#childScope/4", 2);
	list_default({ item: $item });
	_patch_child_end();
	$fg__input_color && _client_guard($scope0_reason, 3) && _patch_render($scope0_id, "__tests__/template.marko_1_input_color#0:8/setup", "input_color");
	$fg__input_color && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_3_input_color#0:8/setup", "input_color");
	$fg__input_selected && _client_guard($scope0_reason, 5) && _patch_render($scope0_id, "__tests__/template.marko_2_input_selected#0:10/setup", "input_selected");
	_scope($scope0_id, {
		input_color: _write_if($scope0_reason, 0) && ($ui__input_rows__OR__input_show || _unfilled_if($scope0_reason, 4)) && input.color,
		input_selected: _write_if($scope0_reason, 5) && ($ui__input_items || _unfilled_if($scope0_reason, 6)) && input.selected,
		"ClosureScopes:input_color/13": $wi__input_color && $input_color__closures,
		"#childScope/3": _existing_scope($childScope2),
		"#childScope/4": _existing_scope($childScope3)
	}, "__tests__/template.marko", 0, {
		input_color: ["input.color"],
		input_selected: ["input.selected"]
	}) || ($fg__input_color && $ui__input_rows__OR__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_color", input.color, !_server_guard($scope0_reason, 4)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_color#8/subscribers", "input_color"), $fg__input_selected && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_selected", input.selected, !_server_guard($scope0_reason, 6)));
}, 1);
