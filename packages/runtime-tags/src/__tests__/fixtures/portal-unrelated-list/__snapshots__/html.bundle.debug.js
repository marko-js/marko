// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button>clear</button>${_el_mark($scope0_id, "#button/0")}<ul>`);
	_for_of(open ? [1, 2] : [], (i) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_text_mark($scope1_id, "#text/0", i)}</li>`);
		_scope($scope1_id, {}, "__tests__/template.marko", "3:6");
	}, 0, $scope0_id, "#ul/1", 1, 1, 1, "</ul>", 1);
	_portal_body("body", () => {
		const $scope2_id = _scope_id();
		_html("<aside>unrelated</aside>");
	});
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
