// template.marko
function $onGet() {
	return this.onRead;
}
_resume("__tests__/template.marko/fn/$onGet#1", $onGet);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Def = {
		onRead: _resume_scoped(() => "v:" + input.title, "__tests__/template.marko/fn/$onRead#0", $scope0_id),
		onGet: $onGet
	};
	_for_of([Def.onGet()], (f) => {
		const $scope1_id = _scope_id();
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#2");
		_scope($scope1_id, { f }, "__tests__/template.marko", "3:2", { f: "3:6" });
	}, 0, $scope0_id, "#text/0", $wg__input_title, $wg__input_title, 0, 0, 1);
	_scope($scope0_id, { input_title: input.title }, "__tests__/template.marko", 0, { input_title: ["input.title"] });
}, 1);
