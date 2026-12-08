// template.marko
function $keep(f) {
	return () => f;
}
_resume("a1", $keep);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const go = _resume_scoped(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "a0", $scope0_id);
	const keep = $keep;
	const kept = keep(go);
	_html("<output id=out></output>");
	_for_of([kept()], (f) => {
		const $scope1_id = _scope_id();
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a2");
		_scope($scope1_id, { c: f });
	}, 0, $scope0_id, "a", $wg__input_title, $wg__input_title, 0, 0, 1);
	_scope($scope0_id, {
		d: input.title,
		f: _write_if($scope0_reason, 0) && keep
	});
}, 1);
