// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = NaN;
	_attr_select_value($scope0_id, "#select/0", value, _resume_scoped(function(v) {
		value = v;
	}, "__tests__/template.marko/fn/$valueChange#0", $scope0_id), () => {
		_html(`<select><option${_attr_option_value("")}>empty</option><option${_attr_option_value(NaN)}>nan</option><option${_attr_option_value(0)}>zero</option></select>`);
	});
	_html(_el_mark($scope0_id, "#select/0"));
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {}, "__tests__/template.marko", 0, { "ControlledHandler:#select/0": ["valueChange", "2:21"] });
}, 1);
