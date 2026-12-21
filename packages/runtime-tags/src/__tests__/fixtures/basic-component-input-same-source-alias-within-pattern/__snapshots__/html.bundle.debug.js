// tags/my-button.marko
var my_button_default = _template("__tests__/tags/my-button.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_value_text = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<button>${_text_mark($scope0_id, "#text/1", input.value.text, $wg__input_value_text)} ${_text_mark($scope0_id, "#text/2", input.value.text, $wg__input_value_text * 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/my-button.marko/effect/onClick#0");
	_scope($scope0_id, { onClick: input.onClick }, "__tests__/tags/my-button.marko", 0, { onClick: "1:10" });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let clickCount = 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	my_button_default({
		value: { text: clickCount },
		onClick: _resume_scoped(function() {
			clickCount++;
		}, "__tests__/template.marko/fn/$onClick#0", $scope0_id)
	});
	_set_scope_reason(2);
	const $childScope2 = _peek_scope_id();
	my_button_default({
		onClick: _resume_scoped(function() {
			clickCount++;
		}, "__tests__/template.marko/fn/$onClick2#1", $scope0_id),
		value: attrTag({ text: clickCount })
	});
	_scope($scope0_id, {
		clickCount,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { clickCount: "1:6" });
	_resume_branch($scope0_id);
}, 1);
