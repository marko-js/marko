// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let d = 1;
	const $actFn = _resume_scoped(function() {
		d = 5;
	}, "a0", $scope0_id);
	let [act] = _action($scope0_id, "a1");
	_html(`<button>${_text_mark($scope0_id, "b", d)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		d,
		f: $actFn,
		h: act
	});
}, 1);
