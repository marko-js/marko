// tags/toggle.marko
_shells({ d: "d !d0; b%;<button>toggle</button><!><!>" });
var toggle_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_script($scope0_id, "d0");
	$fg__input_content && _patch_render($scope0_id, "d2", "e");
	_patch_let($scope0_id, "d1", open);
	_scope($scope0_id, {
		e: input.content,
		f: open
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// tags/box.marko
const $template$1 = "<!><!><!>";
const $setup$2 = [[]];
_shells({ b: "b;b%;<!><!><!>" });
var box_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_as__OR__rest = _unfilled_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 1), $fg__rest = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const { as, ...rest } = input;
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : as || "div", rest, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b0", (($fg__input_as ? " d" : "") + ($fg__rest ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_as__OR__rest && as,
		e: _write_if($scope0_reason, 1) && $ui__input_as__OR__rest && rest
	}) || ($fg__input_as && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", as, !_server_guard($scope0_reason, 1)), $fg__rest && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", rest, !_server_guard($scope0_reason, 2)));
});

// tags/mid.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$1 = [
	[],
	[],
	["a>", $setup$2]
];
_shells({ c: [$setup$1, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`] });
var mid_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_title__OR__input_content = _unfilled_if($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 3), $fg__input_content = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 2) << 3 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	box_default({
		as: input.as,
		title: input.title,
		content: input.content
	});
	_patch_child_end();
	(!_client_guard($scope0_reason, 3) || !_client_guard($scope0_reason, 4)) && _patch_render($scope0_id, "c0", (($fg__input_title ? " e" : "") + ($fg__input_content ? " f" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 4) && $ui__input_title__OR__input_content && input.title,
		f: _write_if($scope0_reason, 3) && $ui__input_title__OR__input_content && input.content,
		a: _existing_scope($childScope)
	}) || ($fg__input_title && _unfilled_if($scope0_reason, 4) && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 3)), $fg__input_content && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xf", input.content, !_server_guard($scope0_reason, 4)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a0: "a0",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)($walks)};${((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0), $uf__input_label = _updates_from($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_set_scope_reason($uf__input_label << 1 | $uf__input_label << 3 | $uf__input_label << 7);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	mid_default({
		as: toggle_default,
		title: input.label,
		content: _content_resume("a0", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 0)}</b>`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a1", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: $wi__input_label && _scope_with_id($scope0_id) }), $cg__input_label && "a1", $wg__input_label);
			$wg__input_label || _resume_branch($scope1_id);
		}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.label) && _patch_subscribers($scope0_id, "a2", "d"), { d: input.label })])
	});
	_patch_child_end();
	_scope($scope0_id, {
		e: $wi__input_label && $input_label__closures,
		a: _existing_scope($childScope)
	});
}, 1);
