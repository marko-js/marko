// template.marko
const $template = "<main><!><button>t</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button>t</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_parts = _updates_from($scope0_reason, 0), $fg__input_parts = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let show = true;
	const badge = { content: _content("__tests__/template.marko/content#1", (a, b) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<em>${_text_mark($scope2_id, "#text/0", a, _write_guard($scope2_reason, 0), $scope2_reason, 0)}${_text_mark($scope2_id, "#text/1", b, _write_guard($scope2_reason, 1) * 2, $scope2_reason, 1)}</em>`);
		_scope($scope2_id, {}, "__tests__/template.marko", "2:2");
	}, $scope0_id) };
	_html("<main>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_parts << 1 | $uf__input_parts << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			badge.content(...input.parts);
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_parts#3");
			_scope($scope1_id, { "#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope) }, "__tests__/template.marko", "6:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_parts && _patch_render($scope0_id, "__tests__/template.marko/setup/input_parts#3", "input_parts");
	_patch_let($scope0_id, "__tests__/template.marko/fill/show#2", show);
	_scope($scope0_id, {
		input_parts: input.parts,
		show
	}, "__tests__/template.marko", 0, {
		input_parts: ["input.parts"],
		show: "1:6"
	}) || $fg__input_parts && _patch_write($scope0_id, "PatchMarkedWrite:input_parts", input.parts, !_server_guard($scope0_reason, 0));
}, 1);
