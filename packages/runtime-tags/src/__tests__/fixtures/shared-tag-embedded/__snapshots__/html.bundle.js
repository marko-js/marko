// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<div id=embed><p>before</p>");
	_shared("a0", () => {
		const $scope1_id = _scope_id();
		_html("<aside>shared</aside>");
		_scope($scope1_id, {});
	}, $scope0_id, "a");
	_html("</div>");
});
