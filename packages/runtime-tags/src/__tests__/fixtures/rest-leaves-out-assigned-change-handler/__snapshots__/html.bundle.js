// tags/field.marko
var field_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__rest_valueChange = _write_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const { valueChange: $valueChange2, value, ...rest } = input;
	const { label, ...unpicked } = input;
	const { label: copied, ...inner } = rest;
	_html(`<p>${_text_mark($scope0_id, "a", typeof rest.valueChange, $wg__rest_valueChange)} ${_text_mark($scope0_id, "b", typeof rest.valueChange, $wg__rest_valueChange * 2)}</p><p>${_text_mark($scope0_id, "c", Object.keys(rest).join(), _write_guard($scope0_reason, 1))} ${_text_mark($scope0_id, "d", rest.label, $wg__input_label * 2)}</p><p>${_text_mark($scope0_id, "e", label, $wg__input_label)} ${_text_mark($scope0_id, "f", Object.keys(unpicked).join(), _write_guard($scope0_reason, 4) * 2)}</p><p>${_text_mark($scope0_id, "g", copied, $wg__input_label)} ${_text_mark($scope0_id, "h", Object.keys(inner).join(), _write_guard($scope0_reason, 5) * 2)}</p>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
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
	_html(`<button>Update</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		c: label,
		a: _existing_scope($childScope)
	});
}, 1);
