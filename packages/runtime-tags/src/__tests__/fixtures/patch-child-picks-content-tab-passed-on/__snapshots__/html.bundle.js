// tags/view.marko
const $template$1 = "<!><!><!>";
const $setup$2 = [[]];
_shells({ c: "c;b%;<!><!><!>" });
var view_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_scope($scope0_id, {});
});

// tags/tabs.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$1 = [
	[],
	[],
	["a>", $setup$2]
];
_shells({ b: [$setup$1, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`] });
var tabs_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	view_default({ content: [...input.tab].find((t) => t.active)?.content });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
});

// template.marko
const $setup = [
	[],
	["a4"],
	["b>", $setup$1]
];
_shells({
	a3: "a3 a1;b%;B<!>",
	a2: "a2;b%;A<!>",
	a: [$setup, `;${((_w0) => ` b/${_w0}&b`)($walks)};${((_w0) => `<button class=s>s</button>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_y = _client_guard($scope0_reason, 2), $wg__input_y = _write_guard($scope0_reason, 2), $ui__input_x = _unfilled_if($scope0_reason, 1), $ui__input_y = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_y__closures = /* @__PURE__ */ new Set();
	const $s__closures = /* @__PURE__ */ new Set();
	let s = 0;
	_html(`<button class=s>s</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	tabs_default({ tab: attrTags(attrTag({
		active: input.x === 1,
		content: _content("a2", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`A${_text_mark($scope1_id, "a", input.y, $wg__input_y * 2, $scope0_reason, 2)}`);
			$cg__input_y && _patch_render($scope1_id, "a0");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_y__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_y && "a0", $wg__input_y);
			$wg__input_y || _resume_branch($scope1_id);
		}, $scope0_id, 0)
	}), {
		active: input.x === 2,
		content: _content("a3", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`B${_text_mark($scope2_id, "a", s, 2)}`);
			_subscribe($s__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }), "a1");
		}, $scope0_id, 0)
	}) });
	_patch_child_end();
	_script($scope0_id, "a4");
	_patch_let($scope0_id, "a6", s);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 1) && ($ui__input_x || $ui__input_y) && input.y,
		g: s,
		h: _write_if($scope0_reason, 2) && ($ui__input_y || $ui__input_x) && $input_y__closures,
		i: $s__closures,
		b: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 2) && $ui__input_x && _patch_write($scope0_id, "xf", input.y, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "a5", "f");
}, 1);
