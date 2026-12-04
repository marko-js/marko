// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	let d = n;
	const $actFn = _resume_scoped(function() {
		d = 5;
	}, "__tests__/template.marko_0/actFn2", $scope0_id);
	let act = _action($scope0_id, "__tests__/template.marko_0_act#7/action");
	_html(`<button class=act>${_text_mark($scope0_id, "#text/1", d)}</button>${_el_mark($scope0_id, "#button/0")}<button class=bump>bump</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_script($scope0_id, "__tests__/template.marko_0_act#7");
	_scope($scope0_id, {
		n,
		d,
		$actFn,
		act
	}, "__tests__/template.marko", 0, {
		n: "1:6",
		d: "2:8",
		$actFn: 0,
		act: "3:9"
	});
}, 1);
