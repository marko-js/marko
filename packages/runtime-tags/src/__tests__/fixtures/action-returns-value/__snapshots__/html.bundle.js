// template.marko
function $doubleFn2(x) {
	return x * 2;
}
_resume("a0", $doubleFn2);
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let result = 0;
	const $doubleFn = $doubleFn2;
	let [double] = _action($scope0_id, "a1");
	let [busy] = _action($scope0_id, "a2");
	_html(`<button>${_text_mark($scope0_id, "b", result)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a3");
	_scope($scope0_id, {
		d: $doubleFn,
		f: double,
		h: busy
	});
}, 1);
