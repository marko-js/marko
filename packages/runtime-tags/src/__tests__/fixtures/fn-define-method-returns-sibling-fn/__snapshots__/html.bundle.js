// template.marko
function $onGet() {
	return this.onRead;
}
_resume("a1", $onGet);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Def = {
		onRead: _resume_scoped(() => "v:" + input.title, "a0", $scope0_id),
		onGet: $onGet
	};
	_for_of([Def.onGet()], (f) => {
		const $scope1_id = _scope_id();
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a2");
		_scope($scope1_id, { c: f });
	}, 0, $scope0_id, "a", $wg__input_title, $wg__input_title, 0, 0, 1);
	_scope($scope0_id, { d: input.title });
}, 1);
