// tags/field.marko
const $template = "<label> </label><input>";
const $walks = " D l b";
const $setup = [[]];
_shells({ b: "b; D l ;<label> </label><input>" });
var field_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const uid = _id("A");
	_html(`<label${_attr("for", uid, $scope0_id, "a", 0, 0)}>${_text_mark($scope0_id, "b", input.name, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</label><input${_attr("id", uid, $scope0_id, "c", 0, 0)}${_attr("aria-describedby", input.headingId, $scope0_id, "c", $scope0_reason, 1)}>${_el_mark($scope0_id, "c", _write_guard($scope0_reason, 1))}`);
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a: "a; b%;<h2>Fields</h2><!><!>",
	a1: "a1;b%;<!><!><!>",
	a0: [[
		[],
		[],
		["a>", $setup],
		["b>", $setup]
	], `;${/*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)($walks, $walks)};${/*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template, $template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_visible__OR__input_items = _write_if($scope0_reason, 0), $ui__input_visible = _unfilled_if($scope0_reason, 1), $ui__input_visible__OR__input_items = _unfilled_if($scope0_reason, 0), $fg__input_items = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const headingId = _id("A");
	_html(`<h2${_attr("id", headingId, $scope0_id, "a", 0, 0)}>Fields</h2>`);
	_if(() => {
		if (input.visible !== false) {
			const $scope1_id = _scope_id();
			_for_of(input.items, (item) => {
				const $scope2_id = _scope_id();
				_set_scope_reason(0);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				field_default({
					name: item.key,
					headingId
				});
				_patch_child_end();
				_set_scope_reason(0);
				const $childScope2 = _peek_scope_id($scope2_id, "b", 1);
				field_default({
					name: item.key,
					headingId
				});
				_patch_child_end();
				!_client_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "wg", headingId);
				_scope($scope2_id, {
					_: $wi__input_visible__OR__input_items && _scope_with_id($scope1_id),
					a: _existing_scope($childScope),
					b: _existing_scope($childScope2)
				});
			}, "key", $scope1_id, "a", 1, 1, 1, 0, 0, "a0", $scope0_reason, 2);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a2");
			_scope($scope1_id, { _: $wi__input_visible__OR__input_items && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	$ui__input_visible__OR__input_items && _patch_write($scope0_id, "wg", headingId, 1);
	$fg__input_items && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a2", "f");
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 1) && ($ui__input_visible || _unfilled_if($scope0_reason, 2)) && input.items,
		g: $ui__input_visible__OR__input_items && headingId
	}) || $fg__input_items && $ui__input_visible && _patch_write($scope0_id, "xf", input.items, !_server_guard($scope0_reason, 2));
}, 1);
