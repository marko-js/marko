// tags/reader.marko
var reader_default = _template("__tests__/tags/reader.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_onGet = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<span${_attr("data-n", Object.keys(input).length)}></span>${_el_mark($scope0_id, "#span/0", _write_guard($scope0_reason, 0))}`);
	_for_of([input.onGet()], (f) => {
		const $scope1_id = _scope_id();
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/tags/reader.marko/effect#0");
		_scope($scope1_id, { f }, "__tests__/tags/reader.marko", "2:2", { f: "2:6" });
	}, 0, $scope0_id, "#text/1", $wg__input_onGet, $wg__input_onGet, 0, 0, 1);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/reader.marko", 0);
});

// template.marko
function $onGet() {
	return this.onRead;
}
_resume("__tests__/template.marko/fn/$onGet#1", $onGet);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason($wg__input_title << 1 | $wg__input_title << 3);
	const $childScope = _peek_scope_id();
	reader_default({
		onRead: _resume_scoped(() => "v:" + input.title, "__tests__/template.marko/fn/$onRead#0", $scope0_id),
		onGet: $onGet
	});
	_scope($scope0_id, {
		input_title: input.title,
		"#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_title: ["input.title"] });
}, 1);
