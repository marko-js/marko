// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_v = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let bound = input.v;
	_html(`<textarea id=attr>${_textarea_value(input.v)}</textarea>${_el_mark($scope0_id, "#textarea/0", $wg__input_v)}<textarea id=bound>${_attr_textarea_value($scope0_id, "#textarea/1", bound, _resume_scoped((_new_bound) => bound = _new_bound, "__tests__/template.marko/fn/$valueChange#0", $scope0_id))}</textarea>${_el_mark($scope0_id, "#textarea/1")}<textarea id=body>${_textarea_value(input.v)}</textarea>${_el_mark($scope0_id, "#textarea/2", $wg__input_v)}<p id=text>${_text_mark($scope0_id, "#text/3", input.v, $wg__input_v)}</p>`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#textarea/1": ["valueChange"] });
}, 1);
