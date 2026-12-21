// template.marko
const $template = "<main><ul></ul><button>+</button></main>";
const $walks = "D b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D b ;<main><ul></ul><button>+</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_note = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let pairs = { a: 1 };
	_html("<main><ul>");
	_for_in(pairs, (k, v) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_escape(k)}=${_text_mark($scope1_id, "#text/1", v, 2)} (${_text_mark($scope1_id, "#text/2", input.note, _write_guard($scope0_reason, 0) * 2)})</li>`);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_note#2");
		_scope($scope1_id, {}, "__tests__/template.marko", "4:6");
	}, 0, $scope0_id, "#ul/0", 1, 1, 1, "</ul>", 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_note && _patch_render($scope0_id, "__tests__/template.marko/setup/input_note#2", "input_note");
	_patch_let($scope0_id, "__tests__/template.marko/fill/pairs#1", pairs);
	_scope($scope0_id, {
		input_note: input.note,
		pairs
	}, "__tests__/template.marko", 0, {
		input_note: ["input.note"],
		pairs: "1:6"
	}) || $fg__input_note && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 0));
}, 1);
