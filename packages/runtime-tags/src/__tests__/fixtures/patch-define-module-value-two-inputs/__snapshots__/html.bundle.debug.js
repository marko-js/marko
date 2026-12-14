// lib.ts
const lib = { unit: "km" };

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 1), $uf__input_other = _updates_from($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_other = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let open = true;
	const Panel = { content: _content("__tests__/template.marko_2*content", ({ unit, a, b }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $ui__unit__OR__a = _unfilled_if($scope2_reason, 0), $ui__unit__OR__b = _unfilled_if($scope2_reason, 1), $ui__a__OR__b = _unfilled_if($scope2_reason, 2), $fg__unit = _filled_guard($scope2_reason, 3);
		_html(`<em>${_text_mark($scope2_id, "#text/0", a + unit, _write_guard($scope2_reason, 0), $scope2_reason, 0)}</em><em>${_text_mark($scope2_id, "#text/1", b + unit, _write_guard($scope2_reason, 1), $scope2_reason, 1)}</em>`);
		_patch_render($scope2_id, "__tests__/template.marko_2_unit#4_a#5/setup", (($fg__unit ? " unit" : "") + (_filled_guard($scope2_reason, 4) ? " a" : "")).slice(1), $scope2_reason, 0);
		_patch_render($scope2_id, "__tests__/template.marko_2_unit#4_b#7/setup", (($fg__unit ? " unit" : "") + (_filled_guard($scope2_reason, 5) ? " b" : "")).slice(1), $scope2_reason, 1);
		_scope($scope2_id, { unit: _write_if($scope2_reason, 2) && ($ui__a__OR__b || $ui__unit__OR__a || $ui__unit__OR__b) && unit }, "__tests__/template.marko", "3:2", {
			unit: "3:17",
			a: "3:23",
			b: "3:26"
		}) || $fg__unit && $ui__a__OR__b && _patch_write($scope2_id, "PatchMarkedWrite:unit", unit, 1);
	}, $scope0_id) };
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_label << 1 | $uf__input_other << 3 | _updates_from($scope0_reason, 0) << 5 | $uf__input_label << 9 | $uf__input_other << 11);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			Panel.content({
				unit: lib.unit,
				a: input.label,
				b: input.other
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:4/setup");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_other#0:5/setup");
			_scope($scope1_id, { "#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope) }, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_label && _patch_render($scope0_id, "__tests__/template.marko_1_input_label#0:4/setup", "input_label");
	$fg__input_other && _patch_render($scope0_id, "__tests__/template.marko_1_input_other#0:5/setup", "input_other");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#6/fill", open);
	_scope($scope0_id, {
		input_label: input.label,
		input_other: input.other,
		open
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_other: ["input.other"],
		open: "2:6"
	}) || ($fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)), $fg__input_other && _patch_write($scope0_id, "PatchMarkedWrite:input_other", input.other, !_server_guard($scope0_reason, 2)));
}, 1);
