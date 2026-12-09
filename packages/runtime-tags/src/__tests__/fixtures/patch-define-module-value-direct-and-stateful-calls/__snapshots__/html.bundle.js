// lib.ts
const lib = { unit: "km" };

// template.marko
const $Panel_content__walks = "D l";
const $Panel_content__template = "<em> </em>";
_shells({ a: `a !a3;${((_w0) => `/${_w0}&%b b`)($Panel_content__walks)};${((_w0) => `${_w0}<!><button class=toggle>toggle</button>`)($Panel_content__template)}` });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	const Panel = { content: _content("a0", ({ unit, label }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $ui__unit__OR__label = _unfilled_if($scope2_reason, 0), $fg__unit = _filled_guard($scope2_reason, 1);
		_html(`<em>${_text_mark($scope2_id, "a", label + unit, _write_guard($scope2_reason, 0), $scope2_reason, 0)}</em>`);
		_patch_render($scope2_id, "a1", (($fg__unit ? " d" : "") + (_filled_guard($scope2_reason, 2) ? " e" : "")).slice(1), $scope2_reason, 0);
		_scope($scope2_id, { d: _write_if($scope2_reason, 2) && $ui__unit__OR__label && unit }) || $fg__unit && _unfilled_if($scope2_reason, 2) && _patch_write($scope2_id, "xd", unit, 1);
	}, $scope0_id) };
	_set_scope_reason($uf__input_label << 1 | $uf__input_label << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	Panel.content({
		unit: lib.unit,
		label: input.label
	});
	_patch_child_end();
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_label << 1 | $uf__input_label << 5);
			const $childScope2 = _peek_scope_id($scope1_id, "a", 1);
			Panel.content({
				unit: lib.unit,
				label: input.label
			});
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a2");
			_scope($scope1_id, { a: _write_if($scope0_reason, 0) && _existing_scope($childScope2) });
			return 0;
		}
	}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a3");
	$fg__input_label && _patch_render($scope0_id, "a2", "f");
	_patch_let($scope0_id, "a4", open);
	_scope($scope0_id, {
		f: input.label,
		g: open,
		a: _existing_scope($childScope)
	}) || $fg__input_label && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 0));
}, 1);
