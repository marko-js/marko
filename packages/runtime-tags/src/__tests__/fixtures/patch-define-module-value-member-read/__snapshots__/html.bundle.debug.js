// lib.ts
const lib = { unit: { u: "km" } };

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_label = _updates_from($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	const Panel = { content: _content("__tests__/template.marko/content#1", ({ unit, a }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $ui__unit_u__OR__a = _unfilled_if($scope2_reason, 0), $fg__unit_u = _filled_guard($scope2_reason, 1);
		_html(`<em>${_text_mark($scope2_id, "#text/0", a + unit.u, _write_guard($scope2_reason, 0), $scope2_reason, 0)}</em>`);
		_patch_render($scope2_id, "__tests__/template.marko/setup/unit_u+a#4", (($fg__unit_u ? " unit_u" : "") + (_filled_guard($scope2_reason, 2) ? " a" : "")).slice(1), $scope2_reason, 0);
		_scope($scope2_id, { unit_u: _write_if($scope2_reason, 2) && $ui__unit_u__OR__a && unit?.u }, "__tests__/template.marko", "3:2", {
			unit_u: ["unit.u", "3:17"],
			a: "3:23"
		}) || $fg__unit_u && _unfilled_if($scope2_reason, 2) && _patch_write($scope2_id, "PatchMarkedWrite:unit_u", unit?.u, 1);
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
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#3");
			_scope($scope1_id, { "#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope) }, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_label && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#3", "input_label");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#2", open);
	_scope($scope0_id, {
		input_label: input.label,
		open
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		open: "2:6"
	}) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
}, 1);
