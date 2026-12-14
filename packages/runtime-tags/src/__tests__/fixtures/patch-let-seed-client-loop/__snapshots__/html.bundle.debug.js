// template.marko
const $template = "<button>add</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b%;<button>add</button><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_v = _filled_guard($scope0_reason, 1), $fg__input_w = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let n = 1;
	_html(`<button>add</button>${_el_mark($scope0_id, "#button/0")}`);
	_for_until(n, 0, 1, (i) => {
		const $scope1_id = _scope_id();
		let x = input.v;
		_html(`<p>${_escape(i)}:${_text_mark($scope1_id, "#text/1", x, 2)} ${_text_mark($scope1_id, "#text/2", input.w, _write_guard($scope0_reason, 2) * 2)}</p>`);
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_v#0:4/setup");
		_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_w#0:5/setup");
		_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
	}, 0, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_v && _patch_render($scope0_id, "__tests__/template.marko_1_input_v#0:4/setup", "input_v");
	$fg__input_w && _patch_render($scope0_id, "__tests__/template.marko_1_input_w#0:5/setup", "input_w");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#6/fill", n);
	_scope($scope0_id, {
		input_v: input.v,
		input_w: input.w,
		n
	}, "__tests__/template.marko", 0, {
		input_v: ["input.v"],
		input_w: ["input.w"],
		n: "1:6"
	}) || ($fg__input_v && _patch_write($scope0_id, "PatchMarkedWrite:input_v", input.v, !_server_guard($scope0_reason, 1)), $fg__input_w && _patch_write($scope0_id, "PatchMarkedWrite:input_w", input.w, !_server_guard($scope0_reason, 2)));
}, 1);
