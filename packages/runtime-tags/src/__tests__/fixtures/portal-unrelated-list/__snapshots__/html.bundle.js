// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>clear</button>${_el_mark($scope0_id, "a")}<ul>`);
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id();
		_html(`<li>${_text_mark($scope1_id, "a", i)}</li>`);
		_scope($scope1_id, {});
	}, 0, $scope0_id, "b", 1, 1, 1, "</ul>", 1);
	_portal_body("body", () => {
		_scope_id();
		_html("<aside>unrelated</aside>");
	});
	_script($scope0_id, "a0");
	_scope($scope0_id, {});
}, 1);
