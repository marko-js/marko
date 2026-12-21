// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 2;
	_html(`<button class=more>more</button>${_el_mark($scope0_id, "#button/0")}<button class=none>none</button>${_el_mark($scope0_id, "#button/1")}<ul>`);
	_for_until(count, 0, 1, (i) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_escape(i)}</li>`);
		_scope($scope1_id, {}, "__tests__/template.marko", "5:4");
	}, 0, $scope0_id, "#ul/2", 1, 1, 1, "</ul>", 1);
	_for_until(count, 1, 1, (i) => {
		const $scope2_id = _scope_id();
		_html(`<span>${_escape(i)}</span>`);
		_scope($scope2_id, {}, "__tests__/template.marko", "9:2");
	}, 0, $scope0_id, "#text/3", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
