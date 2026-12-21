// tags/a.marko
_shells({ b: "b," });
var a_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	return true;
});

// tags/b.marko
_shells({ c: "c,<i></i>" });
var b_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	_html("<i></i>");
	return input.content;
});

// tags/wrap.marko
const $template$1 = "<!><!><!><!>";
const $walks$1 = "b1b%c";
const $setup$1 = [[]];
_shells({
	e: "e;b1b%;<!><!><!><!>",
	e3: "e3;b%;<!><!><!>"
});
var wrap_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_first__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_first = _filled_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2), $fg__input_visible = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $inputfirstAB_scope = _peek_scope_id();
	let item = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.first ? a_default : b_default, { content: input.content }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "e0");
	_var($scope0_id, "b", $inputfirstAB_scope, "e0");
	_if(() => {
		if (item !== true && input.visible) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", item, {}, 8);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "c", 1, 1, 1, 0, 0, ["e3"], (_return_source(item) | _updates_from($scope0_reason, 3)) << 1, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "e1", (($fg__input_first ? " f" : "") + ($fg__input_content ? " g" : "")).slice(1), $scope0_reason, 0);
	!_client_guard($scope0_reason, 3) && _patch_render($scope0_id, "e2", $fg__input_visible && "i");
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 2) && $ui__input_first__OR__input_content && input.first,
		g: _write_if($scope0_reason, 1) && $ui__input_first__OR__input_content && input.content,
		i: input.visible,
		j: _write_if($scope0_reason, 3) && item
	}) || ($fg__input_first && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.first, !_server_guard($scope0_reason, 1)), $fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xg", input.content, !_server_guard($scope0_reason, 2)), $fg__input_visible && _patch_write($scope0_id, "xi", input.visible, !_server_guard($scope0_reason, 3)));
});

// tags/host.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks$1);
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	d0: "d0",
	d: [$setup, `;${((_w0) => `b/${_w0}&b`)($walks$1)};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var host_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $uf__input_first = _updates_from($scope0_reason, 2), $ui__input_first = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const Item = { content: _content_resume("d0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<button>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 1)}</button>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "d1", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_label && "d1", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.label) && _patch_subscribers($scope0_id, "d2", "d"), { d: input.label })]) };
	_set_scope_reason($uf__input_first << 1 | $uf__input_first << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		content: Item,
		first: input.first,
		visible: true
	});
	_patch_child_end();
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && ($ui__input_first || _unfilled_if($scope0_reason, 1)) && input.label,
		g: _write_if($scope0_reason, 1) && $input_label__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 1) && $ui__input_first && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "d2", "d");
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a0: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2), $fg__input_first = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 3 | _updates_from($scope0_reason, 3) << 5);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			host_default({
				label: input.label,
				first: input.first
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a1");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a2");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a0"], $scope0_reason, 1);
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "a1", "e");
	$fg__input_first && $cg__input_show && _patch_render($scope0_id, "a2", "f");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.label,
		f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.first
	}) || ($fg__input_label && $ui__input_show && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)), $fg__input_first && $ui__input_show && _patch_write($scope0_id, "xf", input.first, !_server_guard($scope0_reason, 3)));
}, 1);
