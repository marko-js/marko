// tags/field.marko
var field_default = _template("__tests__/tags/field.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__rest_valueChange = _write_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const { valueChange: $valueChange2, value, ...rest } = input;
	const { label, ...unpicked } = input;
	const { label: copied, ...inner } = rest;
	_html(`<p>${_text_mark($scope0_id, "#text/0", typeof rest.valueChange, $wg__rest_valueChange)} ${_text_mark($scope0_id, "#text/1", typeof rest.valueChange, $wg__rest_valueChange * 2)}</p><p>${_text_mark($scope0_id, "#text/2", Object.keys(rest).join(), _write_guard($scope0_reason, 1))} ${_text_mark($scope0_id, "#text/3", rest.label, $wg__input_label * 2)}</p><p>${_text_mark($scope0_id, "#text/4", label, $wg__input_label)} ${_text_mark($scope0_id, "#text/5", Object.keys(unpicked).join(), _write_guard($scope0_reason, 4) * 2)}</p><p>${_text_mark($scope0_id, "#text/6", copied, $wg__input_label)} ${_text_mark($scope0_id, "#text/7", Object.keys(inner).join(), _write_guard($scope0_reason, 5) * 2)}</p>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/field.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let label = "a";
	_set_scope_reason(2730);
	const $childScope = _peek_scope_id();
	field_default({
		value: 1,
		valueChange: function() {},
		label
	});
	_html(`<button>Update</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		label,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { label: "1:6" });
}, 1);
