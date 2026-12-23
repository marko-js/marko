// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	const Wrap = { content: _content("__tests__/tags/child.marko/content#0", ({ content }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_dynamic_tag($scope1_id, "#text/0", content, { text: input.title }, 0, 0, $wg__input_title);
		$wi__input_title && _subscribe($input_title__closures, _scope($scope1_id, {
			content,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/child.marko", "1:2", { content: "1:16" }), "__tests__/tags/child.marko/subscribe/input_title#1", $wg__input_title);
	}, $scope0_id) };
	Wrap.content({ content: _content_resume("__tests__/tags/child.marko/content#2", ({ text }) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", text, _write_guard($scope2_reason, 0))}</p>`);
		_write_if($scope2_reason, 0) && _scope($scope2_id, {}, "__tests__/tags/child.marko", "4:2");
	}, $scope0_id) });
	$wi__input_title && _scope($scope0_id, { "ClosureScopes:input_title/4": $input_title__closures }, "__tests__/tags/child.marko", 0, { input_title: ["input.title"] });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let title = "a";
	_html(`<button>change</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	child_default({ title });
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		title,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { title: "1:6" });
}, 1);
