// template.marko
function $keep(f) {
	return () => f;
}
_resume("__tests__/template.marko/fn/$keep#1", $keep);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const go = _resume_scoped(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "__tests__/template.marko/fn/$go#0", $scope0_id);
	const keep = $keep;
	const kept = keep(go);
	_html("<output id=out></output>");
	_for_of([kept()], (f) => {
		const $scope1_id = _scope_id();
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#2");
		_scope($scope1_id, { f }, "__tests__/template.marko", "5:2", { f: "5:6" });
	}, 0, $scope0_id, "#text/0", $wg__input_title, $wg__input_title, 0, 0, 1);
	_scope($scope0_id, {
		input_title: input.title,
		keep: _write_if($scope0_reason, 0) && keep
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		keep: "3:8"
	});
}, 1);
