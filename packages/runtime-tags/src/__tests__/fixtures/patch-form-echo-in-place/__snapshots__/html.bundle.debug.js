// template.marko
const $template = "<form><input name=title><textarea name=body></textarea><!></form><span> </span>";
const $walks = "D b b%lD l";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1;D b b%lD ;<form><input name=title><textarea name=body></textarea><!></form><span> </span>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2;D ;<p> </p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_error = _write_guard($scope0_reason, 2), $cg__input_values_body = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let body = input.values?.body || "";
	_html(`<form><input${_attr_input_value($scope0_id, "#input/0", input.values?.title, 0, 1, $scope0_reason, 1)} name=title>${_el_mark($scope0_id, "#input/0", _write_guard($scope0_reason, 1))}<textarea name=body>${_attr_textarea_value($scope0_id, "#textarea/1", body, _resume_scoped((_new_body) => body = _new_body, "__tests__/template.marko/fn/$valueChange#0", $scope0_id), 3, $cg__input_values_body << 1, 0)}</textarea>${_el_mark($scope0_id, "#textarea/1")}`);
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "#text/0", input.error, $wg__input_error, $scope0_reason, 2)}</p>`);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_error#3");
			_scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:4");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, $wg__input_error, 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 2);
	_html(`</form><span>${_text_mark($scope0_id, "#text/3", body, 1, $cg__input_values_body << 1, 0)}</span>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#textarea/1": ["valueChange"] });
}, 1);
