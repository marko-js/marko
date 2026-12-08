// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const get = _resume_scoped(() => "v:" + input.title, "a0", $scope0_id);
	_html("<output id=out></output>");
	_for_of([get()], (v) => {
		const $scope1_id = _scope_id();
		_html(`<span>${_text_mark($scope1_id, "a", v, $wg__input_title)}</span>`);
		_write_if($scope0_reason, 0) && _scope($scope1_id, {});
	}, 0, $scope0_id, "a", $wg__input_title, $wg__input_title, 0, 0, 1);
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		e: input.title,
		f: get
	});
}, 1);
