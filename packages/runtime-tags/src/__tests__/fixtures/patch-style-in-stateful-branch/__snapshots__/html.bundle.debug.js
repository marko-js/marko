// v:template.marko.css
var v_template_marko_default = ".x { color: var(--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19in-19stateful-19branch-1btemplate-1amarko_0); }";

// template.marko
const $template = "<!><!><button>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_color = _filled_guard($scope0_reason, 1), $fg__input_x = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let s = true;
	_if(() => {
		if (s) {
			const $scope1_id = _scope_id();
			_html(`${_style_html(`--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19style-19in-19stateful-19branch-1btemplate-1amarko_0:${_escape_style_value(input.color)};`)}${_el_mark($scope1_id, "#style/0", _write_guard($scope0_reason, 1))}<b class=x>${_text_mark($scope1_id, "#text/1", input.x, _write_guard($scope0_reason, 2))}</b>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_color#2");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_x#3");
			_scope($scope1_id, {}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_color && _patch_render($scope0_id, "__tests__/template.marko/setup/input_color#2", "input_color");
	$fg__input_x && _patch_render($scope0_id, "__tests__/template.marko/setup/input_x#3", "input_x");
	_patch_let($scope0_id, "__tests__/template.marko/fill/s#1", s);
	_scope($scope0_id, {
		input_color: input.color,
		input_x: input.x,
		s
	}, "__tests__/template.marko", 0, {
		input_color: ["input.color"],
		input_x: ["input.x"],
		s: "1:6"
	}) || ($fg__input_color && _patch_write($scope0_id, "PatchMarkedWrite:input_color", input.color, !_server_guard($scope0_reason, 1)), $fg__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 2)));
}, 1);
