// tags/reader.marko
var reader_default = _template("__tests__/tags/reader.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/reader.marko/effect#0");
	_scope($scope0_id, { input_value: input.value }, "__tests__/tags/reader.marko", 0, { input_value: ["input.value"] });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_plain = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const get = _resume_scoped(() => "v:" + input.title, "__tests__/template.marko/fn/$get#0", $scope0_id);
	_html("<output id=out></output>");
	_dynamic_tag($scope0_id, "#text/0", input.plain ? null : reader_default, { value: get() }, 0, 0, _write_guard($scope0_reason, 0));
	_write_if($scope0_reason, 0) && _scope($scope0_id, {
		input_title: $wi__input_plain && input.title,
		input_plain: _write_if($scope0_reason, 1) && input.plain,
		get: $wi__input_plain && get
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		input_plain: ["input.plain"],
		get: "3:8"
	});
}, 1);
