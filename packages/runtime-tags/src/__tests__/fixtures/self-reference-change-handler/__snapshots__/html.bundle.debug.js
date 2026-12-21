// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let x = input.x;
	let a = x;
	_html(`<p>${_text_mark($scope0_id, "#text/0", a)}</p><button class=set>set</button>${_el_mark($scope0_id, "#button/1")}<button class=x>x</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		a,
		"TagVariableChange:a": _resume_scoped(function(next) {
			console.log("change", next, a);
		}, "__tests__/template.marko/fn/$valueChange#0", $scope0_id) || void 0
	}, "__tests__/template.marko", 0, {
		a: "2:6",
		"TagVariableChange:a": ["aChange", "2:6"]
	});
}, 1);
