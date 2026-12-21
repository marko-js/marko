// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let children = [1];
	_html(`<div${_attr("data-children", children.length)}>Before `);
	_for_of(children, () => {
		const $scope1_id = _scope_id();
		_html("Child");
		_scope($scope1_id, {}, "__tests__/template.marko", "4:4");
	}, 0, $scope0_id, "#text/1");
	_html(`</div>${_el_mark($scope0_id, "#div/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/children#0");
	_scope($scope0_id, { children }, "__tests__/template.marko", 0, { children: "1:6" });
}, 1);
