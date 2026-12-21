// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let bar = 0;
	const { fooChange: $fooChange, foo } = {
		foo: 1,
		fooChange: _resume_scoped(function(v) {
			bar = v;
		}, "__tests__/template.marko/fn/$foo#0", $scope0_id)
	};
	_html(`<button>${_escape(foo)}:${_text_mark($scope0_id, "#text/2", bar, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/$fooChange#1");
	_scope($scope0_id, {
		bar,
		$fooChange
	}, "__tests__/template.marko", 0, {
		bar: "1:5",
		$fooChange: "9:20"
	});
}, 1);
