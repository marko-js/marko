// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	const [{ valueChange: $valueChange, value }] = [{
		value: count,
		valueChange: _resume_scoped(function(v) {
			count = v;
		}, "__tests__/template.marko/fn/$value#0", $scope0_id)
	}];
	_html(`<button>${_text_mark($scope0_id, "#text/1", value)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/$valueChange#1");
	_scope($scope0_id, {
		value,
		$valueChange
	}, "__tests__/template.marko", 0, {
		value: "2:11",
		$valueChange: "3:21"
	});
}, 1);
