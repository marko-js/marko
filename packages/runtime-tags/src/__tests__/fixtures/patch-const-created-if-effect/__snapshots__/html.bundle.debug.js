// template.marko
const $template = "<button class=open>inc</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%;<button class=open>inc</button><!><!>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 __tests__/template.marko/setup/n#5;D ;<p> </p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $sg__input_label = _server_guard($scope0_reason, 1), $fg__input_label2 = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=open>inc</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $fg__input_label = _filled_guard($scope0_reason, 1);
			const y = input.label + "!";
			$fg__input_label && _patch_write($scope1_id, "PatchMarkedWrite:y", y, !$sg__input_label);
			_html(`<p>${_text_mark($scope1_id, "#text/0", y + n)}</p>`);
			_script($scope1_id, "__tests__/template.marko/effect/y#1", 1, $fg__input_label);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#4");
			_patch_render($scope1_id, "__tests__/template.marko/setup/n+y#6", $fg__input_label && "y");
			_scope($scope1_id, {
				y,
				_: _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "3:2", { y: "4:10" });
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#3"], $scope0_reason, 0);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_label2 && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#4", "input_label");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#2", n);
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label,
		n
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		n: "1:6"
	}) || $fg__input_label2 && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !$sg__input_label);
}, 1);
