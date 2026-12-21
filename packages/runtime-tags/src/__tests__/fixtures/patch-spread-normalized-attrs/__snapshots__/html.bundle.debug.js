// template.marko
const $template = "<button class=inc> </button><div>x</div><!><input>";
const $walks = " D l b%b b";
const $setup = [[], [
	"__tests__/template.marko/effect/input_field#0",
	"__tests__/template.marko/effect/input_attrs#1",
	"__tests__/template.marko/effect#2"
]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect/input_field#0 __tests__/template.marko/effect/input_attrs#1 __tests__/template.marko/effect#2; D l b%b ;<button class=inc> </button><div>x</div><!><input>",
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5 !__tests__/template.marko/effect/input_link#3; ;<a>z</a>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_link = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=inc>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}<div${_attrs(input.attrs, "#div/2", $scope0_id, "div", 0, $scope0_reason, 0)}>x</div>${_el_mark($scope0_id, "#div/2")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<a${_attrs(input.link, "#a/0", $scope1_id, "a", 0, $scope0_reason, 2)}>z</a>${_el_mark($scope1_id, "#a/0")}`);
			_script($scope1_id, "__tests__/template.marko/effect/input_link#3");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_link#6");
			_scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2", { "EventAttributes:#a/0": ["...input.link", "4:22"] });
			return 0;
		}
	}, $scope0_id, "#text/3", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope0_reason, 1);
	_html(`<input${_attrs(input.field, "#input/4", $scope0_id, "input", 1, $scope0_reason, 3)}>${_el_mark($scope0_id, "#input/4")}`);
	_script($scope0_id, "__tests__/template.marko/effect/input_field#0");
	_script($scope0_id, "__tests__/template.marko/effect/input_attrs#1");
	_script($scope0_id, "__tests__/template.marko/effect#2");
	$fg__input_link && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_link#6", "input_link");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#4", n);
	_scope($scope0_id, {
		input_link: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.link,
		n
	}, "__tests__/template.marko", 0, {
		input_link: ["input.link"],
		n: "1:6",
		"EventAttributes:#div/2": ["...input.attrs", "3:9"],
		"ControlledHandler:#input/4": ["...input.field", "5:11"],
		"EventAttributes:#input/4": ["...input.field", "5:11"]
	}) || $fg__input_link && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_link", input.link, !_server_guard($scope0_reason, 2));
}, 1);
