// tags/my-button.marko
var my_button_default = _template("__tests__/tags/my-button.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<button>");
	_dynamic_tag($scope0_id, "#text/1", input.content, {}, 0, 0, _write_guard($scope0_reason, 0));
	_html(`</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/my-button.marko/effect/onClick#0");
	_scope($scope0_id, { onClick: input.onClick }, "__tests__/tags/my-button.marko", 0, { onClick: "1:10" });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $clickCount__closures = new Set();
	let clickCount = 0;
	my_button_default({
		onClick: _resume_scoped(function() {
			clickCount++;
		}, "__tests__/template.marko/fn/$onClick#0", $scope0_id),
		content: _content("__tests__/template.marko/content#1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(_text_mark($scope1_id, "#text/0", clickCount));
			_subscribe($clickCount__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), "__tests__/template.marko/subscribe/clickCount#2");
		}, $scope0_id)
	});
	_scope($scope0_id, {
		clickCount,
		"ClosureScopes:clickCount/2": $clickCount__closures
	}, "__tests__/template.marko", 0, { clickCount: "1:6" });
	_resume_branch($scope0_id);
}, 1);
