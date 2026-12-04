// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	let d = n;
	const $actFn = _resume_scoped(function() {
		d = 5;
	}, "a0", $scope0_id);
	let act = _action($scope0_id, "a1");
	_html(`<button class=act>${_text_mark($scope0_id, "b", d)}</button>${_el_mark($scope0_id, "a")}<button class=bump>bump</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a2");
	_script($scope0_id, "a3");
	_scope($scope0_id, {
		d: n,
		e: d,
		g: $actFn,
		h: act
	});
}, 1);
