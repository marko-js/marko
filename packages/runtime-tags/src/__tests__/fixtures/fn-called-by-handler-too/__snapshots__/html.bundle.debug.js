// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const get = _resume_scoped(() => "v:" + input.title, "__tests__/template.marko/fn/$get#0", $scope0_id);
	_html("<output id=out></output>");
	_for_of([get()], (v) => {
		const $scope1_id = _scope_id();
		_html(`<span>${_text_mark($scope1_id, "#text/0", v, $wg__input_title)}</span>`);
		_write_if($scope0_reason, 0) && _scope($scope1_id, {}, "__tests__/template.marko", "3:2");
	}, 0, $scope0_id, "#text/0", $wg__input_title, $wg__input_title, 0, 0, 1);
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		input_title: input.title,
		get
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		get: "2:8"
	});
}, 1);
