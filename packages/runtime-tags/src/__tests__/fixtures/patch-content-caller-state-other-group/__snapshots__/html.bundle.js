// tags/text-area.marko
const $template = "<div></div>";
const $setup$1 = [[]];
_shells({
	b: "b; ;<div></div>",
	b2: "b2;D l%;<span> </span><!><!>"
});
var text_area_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_error = _write_guard($scope0_reason, 2), $ui__input_error__OR__input_count = _unfilled_if($scope0_reason, 0), $wi__input_error = _write_if($scope0_reason, 2), $ui__input_error = _unfilled_if($scope0_reason, 2), $fg__input_count = _filled_guard($scope0_reason, 3), $fg__input_actions = _filled_guard($scope0_reason, 4), $cg__input_error = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<div>");
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_html(`<span>${_text_mark($scope1_id, "a", input.error + input.count, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</span>`);
			_dynamic_tag($scope1_id, "b", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 4), $scope0_reason, 4);
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "b0");
			_patch_render($scope1_id, "b1", ((_filled_guard($scope0_reason, 2) ? " ^d" : "") + (_filled_guard($scope0_reason, 3) ? " ^e" : "")).slice(1), $scope0_reason, 0);
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_error, 1, 0, 0, ["b2"], $scope0_reason, 2);
	_html(`</div>${_el_mark($scope0_id, "a", $wg__input_error)}`);
	$fg__input_count && $cg__input_error && _patch_render($scope0_id, "b3", "e");
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "b0", "f");
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 3) && $ui__input_error__OR__input_count && input.error,
		e: $wi__input_error && $ui__input_error__OR__input_count && input.count,
		f: $wi__input_error && ($ui__input_error || _unfilled_if($scope0_reason, 4)) && input.actions
	}) || (_filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xd", input.error, !_server_guard($scope0_reason, 2)), $fg__input_count && $ui__input_error && _patch_write($scope0_id, "xe", input.count, !_server_guard($scope0_reason, 3)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "xf", input.actions, !_server_guard($scope0_reason, 4)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a1: "a1 !a0",
	a: [$setup, `;${((_w0) => `/${_w0}&`)(" b")};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_set_scope_reason(158 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	text_area_default({
		error: input.error,
		count,
		actions: attrTag({ content: _content_resume("a1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<button>+</button>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "a0");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
		}, $scope0_id) })
	});
	_patch_child_end();
	_patch_let($scope0_id, "a2", count);
	_scope($scope0_id, {
		e: count,
		a: _existing_scope($childScope)
	});
	_resume_branch($scope0_id);
}, 1);
