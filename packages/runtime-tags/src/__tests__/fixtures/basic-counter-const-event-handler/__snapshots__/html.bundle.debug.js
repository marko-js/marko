// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let clickCount = 0;
	const increment = _resume_scoped(function() {
		clickCount++;
	}, "__tests__/template.marko/fn/$increment#0", $scope0_id);
	_html(`<button>${_text_mark($scope0_id, "#text/1", clickCount)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/increment#1");
	_scope($scope0_id, {
		clickCount,
		increment
	}, "__tests__/template.marko", 0, {
		clickCount: "1:6",
		increment: "2:8"
	});
}, 1);
