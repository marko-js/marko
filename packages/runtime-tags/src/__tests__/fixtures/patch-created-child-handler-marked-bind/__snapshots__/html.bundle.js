// tags/field.marko
const $template = "<textarea></textarea>";
const $setup = [[]];
_shells({ b: "b; ;<textarea></textarea>" });
var field_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onKeyDown = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<textarea></textarea>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0", 1, $fg__input_onKeyDown);
	_scope($scope0_id, { d: input.onKeyDown }) || $fg__input_onKeyDown && _patch_write($scope0_id, "xd", input.onKeyDown, !_server_guard($scope0_reason, 0));
});

// template.marko
_shells({
	a: "a !;b%bD ;<!><!><p> </p>",
	a1: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b")};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let count = 0;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(($scope0_page ? 1 : 0) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			field_default({ onKeyDown: _resume_scoped(function() {
				count++;
			}, "a0", $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	_html(`<p>${_text_mark($scope0_id, "b", count)}</p>`);
	_patch_let($scope0_id, "a2", count);
	_scope($scope0_id, { f: count });
}, 1);
