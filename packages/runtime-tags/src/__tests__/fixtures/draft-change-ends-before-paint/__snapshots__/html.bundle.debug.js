// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	let d = n;
	const $actFn = _resume_scoped(function() {
		d = 5;
	}, "__tests__/template.marko_0/actFn2", $scope0_id);
	let [act] = _action($scope0_id, "__tests__/template.marko_0_$pattern#6/action");
	_html(`<button>${_text_mark($scope0_id, "#text/1", d)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko_0_act#7");
	_scope($scope0_id, {
		d,
		$actFn,
		act
	}, "__tests__/template.marko", 0, {
		d: "2:8",
		$actFn: 0,
		act: "3:10"
	});
}, 1);
