// tags/FancyButton.marko
var FancyButton_default = _template("__tests__/tags/FancyButton.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const { content, ...attrs } = input;
	_html(`<button${_attrs(attrs, "#button/0", $scope0_id, "button")}>`);
	_dynamic_tag($scope0_id, "#text/1", content, {}, 0, 0, _write_guard($scope0_reason, 0));
	_html(`</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/FancyButton.marko/effect/attrs#0");
	_scope($scope0_id, {}, "__tests__/tags/FancyButton.marko", 0, { "EventAttributes:#button/0": ["...attrs", "2:12"] });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $clickCount__closures = new Set();
	let clickCount = 0;
	const $childScope = _peek_scope_id();
	FancyButton_default({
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
		"ClosureScopes:clickCount/2": $clickCount__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { clickCount: "1:6" });
	_resume_branch($scope0_id);
}, 1);
