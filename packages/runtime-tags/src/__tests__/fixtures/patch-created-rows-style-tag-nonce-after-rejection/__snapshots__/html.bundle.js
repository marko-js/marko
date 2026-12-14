// tags/holder.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b2: "b2 Q=a; bD ;<style></style><p class=zFor> </p>"
});
var holder_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 0), $fg__input_tint = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`${_style_html(`${_escape_style_value(input.tint, $scope1_id, "a", "--M_b0", $scope0_reason, 1)};`)}${_el_mark($scope1_id, "a", _write_guard($scope0_reason, 1))}<p class=zFor>${_text_mark($scope1_id, "b", item.id, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "b1");
		_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "b2", $scope0_reason, 0);
	$fg__input_tint && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b1", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_items || _unfilled_if($scope0_reason, 1)) && input.tint }) || $fg__input_tint && $ui__input_items && _patch_write($scope0_id, "xe", input.tint, !_server_guard($scope0_reason, 1));
});

// template.marko
const $setup = [
	[],
	[],
	["b>", $setup$1]
];
_shells({
	a: [$setup, `;${((_w0) => `b%b/${_w0}&b`)("b%c")};${((_w0) => `<!><!>${_w0}<!>`)($template)}`],
	a2: "a2;D ;<i> </i>",
	a3: "a3;D ;<u> </u>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_tint = _write_guard($scope0_reason, 0), $cg__input_tint = _client_guard($scope0_reason, 0), $wi__input_tint = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_if(() => {
		if (globalThis.__STYLE_NONCE_BRANCH_MOVED__) {
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "a", input.tint, $wg__input_tint, $scope0_reason, 0)}</i>`);
			$cg__input_tint && _patch_render($scope1_id, "a0");
			_scope($scope1_id, { _: $wi__input_tint && _scope_with_id($scope0_id) });
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(`<u>${_text_mark($scope2_id, "a", input.tint, $wg__input_tint, $scope0_reason, 0)}</u>`);
			$cg__input_tint && _patch_render($scope2_id, "a1");
			_scope($scope2_id, { _: $wi__input_tint && _scope_with_id($scope0_id) });
			return 1;
		}
	}, $scope0_id, "a", 1, 0, 1, 0, 0, ["a2", "a3"], 0, 0);
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	holder_default({
		items: input.items,
		tint: input.tint
	});
	_patch_child_end();
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
