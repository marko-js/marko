// template.marko
const $template = "<main><h2> </h2><!><button>toggle</button></main>";
const $walks = "E l%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;E l%b ;<main><h2> </h2><!><button>toggle</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_yes = _write_guard($scope0_reason, 1), $fg__input_yes = _filled_guard($scope0_reason, 1), $fg__input_no = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let on = false;
	const label = input.no + "!";
	_html(`<main><h2>${_text_mark($scope0_id, "#text/0", input.yes, $wg__input_yes, $scope0_reason, 1)}</h2>`);
	_if(() => {
		if (on) {
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "#text/0", input.yes, $wg__input_yes)}</b>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_yes#2");
			_scope($scope1_id, {}, "__tests__/template.marko", "5:4");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(`<i>${_text_mark($scope2_id, "#text/0", label, _write_guard($scope0_reason, 0))}</i>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "__tests__/template.marko/setup/label#3");
			_scope($scope2_id, {}, "__tests__/template.marko", "8:4");
			return 1;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_yes && _patch_render($scope0_id, "__tests__/template.marko/setup/input_yes#2", "input_yes");
	$fg__input_no && _patch_render($scope0_id, "__tests__/template.marko/setup/label#3", "label");
	_patch_let($scope0_id, "__tests__/template.marko/fill/on#1", on);
	_scope($scope0_id, {
		input_yes: input.yes,
		on,
		label
	}, "__tests__/template.marko", 0, {
		input_yes: ["input.yes"],
		on: "1:6",
		label: "2:8"
	}) || ($fg__input_yes && _patch_write($scope0_id, "PatchMarkedWrite:input_yes", input.yes, !_server_guard($scope0_reason, 1)), $fg__input_no && _patch_write($scope0_id, "PatchMarkedWrite:label", label, !_server_guard($scope0_reason, 0)));
}, 1);
