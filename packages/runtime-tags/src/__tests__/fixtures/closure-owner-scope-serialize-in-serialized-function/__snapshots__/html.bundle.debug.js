// template.marko
function $text() {
	return "HI";
}
_resume("__tests__/template.marko/fn/$text#0", $text);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const text = $text;
	if (1) {
		const $scope1_id = _scope_id();
		const run = _resume_scoped(function() {
			((el) => el())(_el_read_error).innerHTML = text();
		}, "__tests__/template.marko/fn/$run#1", $scope1_id);
		_html(`<div></div>${_el_mark($scope1_id, "#div/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect/run#2");
		_scope($scope1_id, {
			run,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { run: "4:10" });
	}
	_scope($scope0_id, { text }, "__tests__/template.marko", 0, { text: "1:8" });
}, 1);
