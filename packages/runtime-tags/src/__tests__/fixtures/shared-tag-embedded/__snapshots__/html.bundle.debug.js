// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<div id=embed><p>before</p>");
	const $shared = _shared("__tests__/template.marko_0_#shared#0/shared", () => {
		const $scope1_id = _scope_id();
		_html("<aside>shared</aside>");
		_scope($scope1_id, {}, "__tests__/template.marko", "3:4");
	}, $scope0_id, "#shared/0");
	_html("</div>");
});
