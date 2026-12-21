// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button>+</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let mode = 0;
	_html("<main>");
	_if(() => {
		if (mode === 1) {
			const $scope2_id = _scope_id();
			_html("<b>one</b>");
			_scope($scope2_id, {}, "__tests__/template.marko", "3:4");
			return 0;
		} else if (mode === 2) {
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "#text/0", input.title, _write_guard($scope0_reason, 0))}</i>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_title#2");
			_scope($scope1_id, {}, "__tests__/template.marko", "7:4");
			return 1;
		} else {
			const $scope3_id = _scope_id();
			_html("<s>none</s>");
			_scope($scope3_id, {}, "__tests__/template.marko", "10:4");
			return 2;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_title && _patch_render($scope0_id, "__tests__/template.marko/setup/input_title#2", "input_title");
	_patch_let($scope0_id, "__tests__/template.marko/fill/mode#1", mode);
	_scope($scope0_id, {
		input_title: input.title,
		mode
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		mode: "1:6"
	}) || $fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0));
}, 1);
