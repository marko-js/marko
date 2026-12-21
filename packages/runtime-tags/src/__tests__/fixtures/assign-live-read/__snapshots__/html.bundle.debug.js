// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	const resetCount = _resume_scoped(function() {
		if (count > 0) {
			count = 0;
		}
	}, "__tests__/template.marko/fn/$resetCount#0", $scope0_id);
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}<button></button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect/count#1");
	_script($scope0_id, "__tests__/template.marko/effect/resetCount#2");
	_script($scope0_id, "__tests__/template.marko/effect#3");
	_scope($scope0_id, {
		count,
		resetCount
	}, "__tests__/template.marko", 0, {
		count: "1:6",
		resetCount: "2:8"
	});
}, 1);
