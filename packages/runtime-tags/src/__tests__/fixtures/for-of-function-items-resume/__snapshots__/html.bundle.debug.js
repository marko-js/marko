// template.marko
function $of2() {
	return "b";
}
function $of() {
	return "a";
}
_resume("__tests__/template.marko/fn/$of2#1", $of2);
_resume("__tests__/template.marko/fn/$of#0", $of);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let last = "none";
	forOf([$of, $of2], (fn) => {
		const $scope1_id = _scope_id();
		_html(`<button>x</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#2");
		_scope($scope1_id, {
			fn,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { fn: "2:6" });
	});
	_html(`<span>${_text_mark($scope0_id, "#text/1", last)}</span>`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
