// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button>+</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let show = false;
	_html("<main>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_html(`<p${_attr("data-all", JSON.stringify(input))}>x</p>${_el_mark($scope1_id, "#p/0", _write_guard($scope0_reason, 0))}`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/input#2");
			_scope($scope1_id, {}, "__tests__/template.marko", "3:4");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input && _patch_render($scope0_id, "__tests__/template.marko/setup/input#2", "input");
	_patch_let($scope0_id, "__tests__/template.marko/fill/show#1", show);
	_scope($scope0_id, {
		input,
		show
	}, "__tests__/template.marko", 0, {
		input: 0,
		show: "1:6"
	}) || $fg__input && _patch_write($scope0_id, "PatchMarkedWrite:input", input, !_server_guard($scope0_reason, 0));
}, 1);
