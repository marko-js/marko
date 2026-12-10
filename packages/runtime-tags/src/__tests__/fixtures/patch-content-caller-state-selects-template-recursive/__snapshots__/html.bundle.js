// tags/tree.marko
const $template = "<div><!><!></div>";
const $walks = "D%b%l";
const $setup$1 = [[]];
_shells({
	b: "b;D%b%;<div><!><!></div>",
	b1: "b1;b%;<!><!><!>",
	b2: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
const $content = (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_actions__OR__input_depth = _updates_from($scope0_reason, 2), $uf__input_actions = _updates_from($scope0_reason, 7), $uf__input_depth = _updates_from($scope0_reason, 8), $cg__input_actions = _client_guard($scope0_reason, 7), $ui__input_error__OR__input_depth = _unfilled_if($scope0_reason, 1), $ui__input_depth = _unfilled_if($scope0_reason, 8), $fg__input_actions = _filled_guard($scope0_reason, 7), $cg__input_depth = _client_guard($scope0_reason, 8), $fg__input_open = _filled_guard($scope0_reason, 9);
	const $scope0_id = _scope_id();
	_html("<div>");
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 7), $scope0_reason, 7);
			$cg__input_actions && _patch_render($scope1_id, "b0");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _write_if($scope0_reason, 7) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 6), 1, 0, 0, ["b1"], $scope0_reason, 6);
	_if(() => {
		if (input.depth) {
			const $scope2_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 3) << 1 | _updates_from($scope0_reason, 4) << 3 | $uf__input_actions__OR__input_depth << 5 | $uf__input_actions << 7 | $uf__input_depth << 9 | $uf__input_actions__OR__input_depth << 11 | _updates_from($scope0_reason, 9) << 13 | $uf__input_actions << 15 | $uf__input_depth << 17);
			const $childScope = _peek_scope_id($scope2_id, "a", 1);
			$content({
				depth: input.depth - 1,
				error: input.open,
				actions: input.actions
			});
			_patch_child_end();
			$cg__input_actions && _patch_render($scope2_id, "b3");
			$cg__input_depth && _patch_render($scope2_id, "b4");
			_client_guard($scope0_reason, 9) && _patch_render($scope2_id, "b5");
			_scope($scope2_id, {
				_: _write_if($scope0_reason, 5) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 8), 1, 0, 0, ["b2"], $scope0_reason, 8);
	_html("</div>");
	$fg__input_actions && _client_guard($scope0_reason, 6) && _patch_render($scope0_id, "b0", "f");
	$fg__input_actions && $cg__input_depth && _patch_render($scope0_id, "b3", "f");
	$fg__input_open && $cg__input_depth && _patch_render($scope0_id, "b5", "h");
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 1) && ($ui__input_error__OR__input_depth || _unfilled_if($scope0_reason, 7)) && input.actions,
		h: _write_if($scope0_reason, 8) && ($ui__input_depth || _unfilled_if($scope0_reason, 9)) && input.open
	}) || ($fg__input_actions && $ui__input_error__OR__input_depth && _patch_write($scope0_id, "xf", input.actions, !_server_guard($scope0_reason, 7)), $fg__input_open && $ui__input_depth && _patch_write($scope0_id, "xh", input.open, !_server_guard($scope0_reason, 9)));
};
var tree_default = _template("b", $content);

// template.marko
const $setup = [
	[],
	["a2"],
	["a>", $setup$1]
];
_shells({
	a1: "a1",
	a: [$setup, `;${((_w0) => `/${_w0}& b`)($walks)};${((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 1), $wg__input_title = _write_guard($scope0_reason, 1), $uf__input_open = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	let error = void 0;
	_set_scope_reason(8202 | ($uf__input_open << 7 | $uf__input_open << 9 | $uf__input_open << 11 | $uf__input_open << 19));
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	tree_default({
		depth: 1,
		error,
		open: input.open,
		actions: attrTag({ content: _content_resume("a1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<button>send ${_text_mark($scope1_id, "a", input.title, $wg__input_title * 2, $scope0_reason, 1)}</button>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a0", $cg__input_title);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_title && "a0", $wg__input_title);
			$wg__input_title || _resume_branch($scope1_id);
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a4", error);
	_scope($scope0_id, {
		f: input.title,
		g: error,
		h: _write_if($scope0_reason, 1) && $input_title__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.title, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a3", "f");
}, 1);
