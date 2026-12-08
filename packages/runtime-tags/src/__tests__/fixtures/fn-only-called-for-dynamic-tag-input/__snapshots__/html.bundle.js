// tags/reader.marko
var reader_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { d: input.value });
});

// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_plain = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const get = _resume_scoped(() => "v:" + input.title, "a0", $scope0_id);
	_html("<output id=out></output>");
	_dynamic_tag($scope0_id, "a", input.plain ? null : reader_default, { value: get() }, 0, 0, _write_guard($scope0_reason, 0));
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		d: $wi__input_plain && input.title,
		e: _write_if($scope0_reason, 1) && input.plain,
		f: $wi__input_plain && get
	});
}, 1);
