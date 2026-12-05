// template.marko
function $doubleFn2(x) {
	return x * 2;
}
_resume("__tests__/template.marko_0/doubleFn2", $doubleFn2);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let result = 0;
	const $doubleFn = $doubleFn2;
	let [double] = _action($scope0_id, "__tests__/template.marko_0_$pattern#4/action");
	let [busy] = _action($scope0_id, "__tests__/template.marko_0_$pattern2#6/action");
	_html(`<button>${_text_mark($scope0_id, "#text/1", result)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		$doubleFn,
		double,
		busy
	}, "__tests__/template.marko", 0, {
		$doubleFn: 0,
		double: "2:10",
		busy: "3:10"
	});
}, 1);
