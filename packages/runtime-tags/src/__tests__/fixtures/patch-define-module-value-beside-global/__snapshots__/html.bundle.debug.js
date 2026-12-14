// lib.ts
const lib = { unit: "km" };

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let open = true;
	const Panel = { content: _content("__tests__/template.marko_2*content", ({ unit, a }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $ui__unit__OR__a = _unfilled_if($scope2_reason, 0), $fg__unit = _filled_guard($scope2_reason, 1), $fg__a = _filled_guard($scope2_reason, 2);
		_html(`<em>${_text_mark($scope2_id, "#text/0", $global$1.brand + unit + a, 1, (2 | _updates_from($scope2_reason, 0)) << 1, 0)}</em>`);
		_fill_global_subscribe("__tests__/template.marko_2_$global_brand#0:11_unit#3_a#4", $scope2_id, _client_guard($scope2_reason, 0));
		_patch_render($scope2_id, "__tests__/template.marko_2_unit#3_a#4/setup", (($fg__unit ? " unit" : "") + ($fg__a ? " a" : "")).slice(1), $scope2_reason, 0);
		_scope($scope2_id, {
			unit: ($ui__unit__OR__a || _unfilled_if()) && unit,
			a: ($ui__unit__OR__a || _unfilled_if()) && a
		}, "__tests__/template.marko", "3:2", {
			unit: "3:17",
			a: "3:23"
		}) || ($fg__unit && ($ui__unit__OR__a || _unfilled_if()) && _patch_write($scope2_id, "PatchMarkedWrite:unit", unit, 1), $fg__a && ($ui__unit__OR__a || _unfilled_if()) && _patch_write($scope2_id, "PatchMarkedWrite:a", a, !_server_guard($scope2_reason, 2)));
	}, $scope0_id) };
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_label << 1 | $uf__input_label << 5);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			Panel.content({
				unit: lib.unit,
				a: input.label
			});
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:4/setup");
			_scope($scope1_id, { "#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope) }, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_label && _patch_render($scope0_id, "__tests__/template.marko_1_input_label#0:4/setup", "input_label");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#5/fill", open);
	_scope($scope0_id, {
		input_label: input.label,
		open
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		open: "2:6"
	}) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
}, 1);
