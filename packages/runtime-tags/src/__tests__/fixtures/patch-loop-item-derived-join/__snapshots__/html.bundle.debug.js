// template.marko
const $template = "<button class=n> </button><ul></ul>";
const $walks = " D l b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; D l ;<button class=n> </button><ul></ul>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 __tests__/template.marko/setup/label#4;D%c%;<li><!>:<!></li>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_prefix = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let n = 0;
	const label = `${input.prefix}${n}`;
	_html(`<button class=n>${_text_mark($scope0_id, "#text/1", label)}</button>${_el_mark($scope0_id, "#button/0")}<ul>`);
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_text_mark($scope1_id, "#text/0", item, _write_guard($scope0_reason, 1), $scope0_reason, 1)}:${_text_mark($scope1_id, "#text/1", label, 2)}</li>`);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:4");
	}, 0, $scope0_id, "#ul/2", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", $scope0_reason, 1);
	_html(`</ul>${_el_mark($scope0_id, "#ul/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_prefix+n#2", $fg__input_prefix && "input_prefix");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_scope($scope0_id, {
		input_prefix: input.prefix,
		n,
		label: _write_if($scope0_reason, 1) && label
	}, "__tests__/template.marko", 0, {
		input_prefix: ["input.prefix"],
		n: "1:6",
		label: "2:8"
	}) || $fg__input_prefix && _patch_write($scope0_id, "PatchMarkedWrite:input_prefix", input.prefix, !_server_guard($scope0_reason, 0));
}, 1);
