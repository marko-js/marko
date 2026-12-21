// template.marko
const $template = "<form><input name=q><!></form><p> </p>";
const $walks = "D b%lD l";
const $setup = [["__tests__/template.marko/setup/kept+$valueChange#5"], ["__tests__/template.marko/effect#2"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko __tests__/template.marko/setup/kept+$valueChange#5!__tests__/template.marko/effect#2;D b%lD ;<form><input name=q><!></form><p> </p>",
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6 __tests__/template.marko/setup/kept+$valueChange#8!__tests__/template.marko/effect#3; b bD ;<input name=detail><input name=copy><span> </span>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_more = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let kept = input.q;
	const $valueChange = _resume_scoped((_new_kept) => kept = _new_kept, "__tests__/template.marko/fn/$valueChange2#0", $scope0_id);
	_html(`<form><input${_attr_input_value($scope0_id, "#input/0", kept, $valueChange)} name=q>${_el_mark($scope0_id, "#input/0")}`);
	_if(() => {
		if (input.more) {
			const $scope1_id = _scope_id();
			let detail = input.more;
			_html(`<input${_attr_input_value($scope1_id, "#input/0", detail, _resume_scoped((_new_detail) => detail = _new_detail, "__tests__/template.marko/fn/$valueChange3#1", $scope1_id), 3, $cg__input_more << 1, 0)} name=detail>${_el_mark($scope1_id, "#input/0")}<input${_attr_input_value($scope1_id, "#input/1", kept, $valueChange)} name=copy>${_el_mark($scope1_id, "#input/1")}<span>${_text_mark($scope1_id, "#text/2", detail, 1, $cg__input_more << 1, 0)}</span>`);
			_script($scope1_id, "__tests__/template.marko/effect#3");
			$cg__input_more && _patch_render($scope1_id, "__tests__/template.marko/setup/input_more#7");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:4", {
				"ControlledHandler:#input/0": ["valueChange"],
				"ControlledHandler:#input/1": ["valueChange"]
			});
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#6"], $scope0_reason, 1);
	_html(`</form><p>${_text_mark($scope0_id, "#text/2", kept)}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_patch_write($scope0_id, "PatchWrite:$valueChange", $valueChange, 1);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko/fill/kept#4", kept);
	_scope($scope0_id, {
		kept: _write_if($scope0_reason, 1) && kept,
		$valueChange
	}, "__tests__/template.marko", 0, {
		kept: "1:6",
		$valueChange: 0,
		"ControlledHandler:#input/0": ["valueChange"]
	});
}, 1);
